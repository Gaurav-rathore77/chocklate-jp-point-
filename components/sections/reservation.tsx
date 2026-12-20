"use client";

import { Check, CircleX, Info } from "lucide-react";
import Image from "next/image";
import { useState, type FormEvent, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { photo } from "@/lib/images";
import {
  submitReservation,
  type ReservationPayload,
} from "@/lib/reservations";
import { cn } from "@/lib/utils";

type FieldName = keyof ReservationPayload;
type FieldErrors = Partial<Record<FieldName, string>>;

const emptyForm: ReservationPayload = {
  fullName: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  guests: "2",
  requests: "",
};

function todayISO() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

function validate(values: ReservationPayload): FieldErrors {
  const errors: FieldErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your name.";
  }
  if (!/^[+\d][\d\s()-]{6,}$/.test(values.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.date) {
    errors.date = "Please choose a date.";
  } else {
    const chosen = new Date(`${values.date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (Number.isNaN(chosen.getTime())) {
      errors.date = "Please choose a valid date.";
    } else if (chosen < today) {
      errors.date = "Please choose today or a later date.";
    }
  }
  if (!values.time) {
    errors.time = "Please choose a time.";
  }
  if (!values.guests) {
    errors.guests = "Please choose the number of guests.";
  }

  return errors;
}

type FieldProps = {
  name: FieldName;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
};

function Field({ name, label, error, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label
        htmlFor={name}
        className="block text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-muted"
      >
        {label}
      </label>
      {children}
      {error && (
        <p
          id={`${name}-error`}
          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E87853]"
        >
          <CircleX className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

export function Reservation() {
  const [values, setValues] = useState<ReservationPayload>(emptyForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "demo">("idle");

  const inputClass = (name: FieldName) =>
    cn(
      "mt-2 w-full border bg-ink px-4 py-3.5 text-sm text-cream outline-none transition-colors placeholder:text-muted/45 focus:ring-1 focus:ring-accent/30",
      errors[name]
        ? "border-[#E87853] focus:border-[#E87853]"
        : "border-line focus:border-accent",
    );

  const update = (field: FieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus("idle");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setStatus("idle");
      const firstInvalid = Object.keys(found)[0];
      event.currentTarget
        .querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    setStatus("sending");
    const result = await submitReservation(values);
    setStatus(result.demo ? "demo" : "idle");
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <Section
      id="reserve"
      index="08"
      aria-label="Table reservation demo"
      className="scroll-mt-24 overflow-hidden"
    >
      <div className="absolute inset-0 -z-20">
        <Image
          src={photo("photo-1514933651103-005eec06c04b", 1800)}
          alt=""
          fill
          aria-hidden="true"
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/92" />
      <div
        aria-hidden="true"
        className="bg-texture pointer-events-none absolute inset-0 -z-10 opacity-70"
      />

      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-20">
          <div>
            <Eyebrow>Reservations</Eyebrow>
            <h2 className="mt-7 font-heading text-[clamp(3.2rem,6.6vw,6.4rem)] font-medium uppercase leading-[0.86] tracking-[-0.02em] text-cream">
              Make it
              <br />
              <span className="text-outline">a night.</span>
            </h2>
            <p className="mt-8 max-w-md text-sm leading-[1.9] text-muted sm:text-base">
              Good food. Great company. An experience worth remembering.
            </p>

            <div className="mt-10 flex items-start gap-3 border-l-2 border-accent bg-card/60 p-5 text-xs leading-relaxed text-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <p>
                This is a demo form. Nothing is sent or stored, and no table is
                reserved. It is ready to connect to a booking API later.
              </p>
            </div>

            <p className="mt-8 text-[0.62rem] uppercase tracking-[0.3em] text-accent">
              Tuesday – Sunday · 12:00 PM – 11:00 PM
            </p>
          </div>

          <div className="border border-line bg-card p-6 shadow-luxe sm:p-9">
            <div className="flex items-center justify-between border-b border-line pb-6">
              <p className="font-heading text-2xl uppercase tracking-tight text-cream">
                Reserve a table
              </p>
              <span className="text-[0.6rem] uppercase tracking-[0.25em] text-muted">
                Demo form
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field name="fullName" label="Name" error={errors.fullName}>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={values.fullName}
                    onChange={(event) => update("fullName", event.target.value)}
                    placeholder="Your name"
                    aria-invalid={!!errors.fullName}
                    aria-describedby={errors.fullName ? "fullName-error" : undefined}
                    className={inputClass("fullName")}
                  />
                </Field>

                <Field name="email" label="Email" error={errors.email}>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(event) => update("email", event.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={inputClass("email")}
                  />
                </Field>

                <Field name="phone" label="Phone" error={errors.phone}>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    placeholder="Your phone number"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    className={inputClass("phone")}
                  />
                </Field>

                <Field name="date" label="Date" error={errors.date}>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    min={todayISO()}
                    value={values.date}
                    onChange={(event) => update("date", event.target.value)}
                    aria-invalid={!!errors.date}
                    aria-describedby={errors.date ? "date-error" : undefined}
                    className={inputClass("date")}
                  />
                </Field>

                <Field name="time" label="Time" error={errors.time}>
                  <input
                    id="time"
                    name="time"
                    type="time"
                    min="12:00"
                    max="23:00"
                    value={values.time}
                    onChange={(event) => update("time", event.target.value)}
                    aria-invalid={!!errors.time}
                    aria-describedby={errors.time ? "time-error" : undefined}
                    className={inputClass("time")}
                  />
                </Field>

                <Field name="guests" label="Guests" error={errors.guests}>
                  <select
                    id="guests"
                    name="guests"
                    value={values.guests}
                    onChange={(event) => update("guests", event.target.value)}
                    aria-invalid={!!errors.guests}
                    aria-describedby={errors.guests ? "guests-error" : undefined}
                    className={inputClass("guests")}
                  >
                    {Array.from({ length: 8 }, (_, index) => index + 1).map((count) => (
                      <option key={count} value={String(count)}>
                        {count} {count === 1 ? "guest" : "guests"}
                      </option>
                    ))}
                    <option value="9+">9+ guests</option>
                  </select>
                </Field>

                <Field
                  name="requests"
                  label="Special requests"
                  error={errors.requests}
                  className="sm:col-span-2"
                >
                  <textarea
                    id="requests"
                    name="requests"
                    rows={3}
                    value={values.requests}
                    onChange={(event) => update("requests", event.target.value)}
                    placeholder="Anything we should know?"
                    className={cn(inputClass("requests"), "resize-none")}
                  />
                </Field>
              </div>

              {hasErrors && (
                <p
                  role="alert"
                  className="mt-5 flex items-center gap-2 text-xs text-[#E87853]"
                >
                  <CircleX className="h-4 w-4" aria-hidden="true" />
                  Please check the highlighted fields.
                </p>
              )}

              {status === "demo" && (
                <p
                  role="status"
                  className="mt-5 flex items-center gap-2 border border-accent/50 bg-accent/5 px-4 py-3 text-xs text-cream"
                >
                  <Check className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  Demo submitted — nothing was sent or saved, and no table has
                  been reserved.
                </p>
              )}

              <div className="mt-8">
                <Button type="submit" variant="primary" size="lg" className="w-full">
                  {status === "sending" ? "Sending…" : "Request a Table"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  );
}

import { photo } from "@/lib/images";

export const menuCategories = [
  "All",
  "Sushi",
  "Ramen",
  "Asian Starters",
  "Mains",
  "Desserts",
  "Drinks",
] as const;

export type MenuCategory = (typeof menuCategories)[number];
export type MenuItemCategory = Exclude<MenuCategory, "All">;

export type MenuItem = {
  name: string;
  price: string;
  category: MenuItemCategory;
  image: string;
  alt: string;
  description: string;
};

export const menuItems: MenuItem[] = [
  // Sushi
  {
    name: "Classic Salmon Sushi",
    price: "₹349",
    category: "Sushi",
    image: photo("photo-1563612116625-3012372fccce", 1100),
    alt: "Assorted salmon nigiri sushi on a dark slate",
    description: "Clean cuts of salmon over seasoned rice, finished with a sharp wasabi note.",
  },
  {
    name: "California Roll",
    price: "₹299",
    category: "Sushi",
    image: photo("photo-1553621042-f6e147245754", 1100),
    alt: "California sushi rolls arranged on a serving tray",
    description: "Crab, avocado and cucumber rolled with a delicate toasted outer layer.",
  },
  {
    name: "Spicy Tuna Roll",
    price: "₹379",
    category: "Sushi",
    image: photo("photo-1579584425555-c3ce17fd4351", 1100),
    alt: "Spicy tuna sushi pieces on a wooden board",
    description: "Fresh tuna, chilli oil and sesame — heat with a clean finish.",
  },
  {
    name: "Dragon Roll",
    price: "₹429",
    category: "Sushi",
    image: photo("photo-1579871494447-9811cf80d66c", 1100),
    alt: "Colourful specialty sushi roll platter",
    description: "Our signature roll: layered seafood, avocado and a glossy house glaze.",
  },

  // Ramen
  {
    name: "Classic Miso Ramen",
    price: "₹349",
    category: "Ramen",
    image: photo("photo-1569718212165-3a8278d5f624", 1100),
    alt: "Ramen bowl with soft-boiled egg and spring onions",
    description: "A rich miso broth, springy noodles, jammy egg and crisp spring onion.",
  },
  {
    name: "Spicy Korean Ramen",
    price: "₹329",
    category: "Ramen",
    image: photo("photo-1612929633738-8fe44f7ec841", 1100),
    alt: "Dark spicy noodle bowl with chilli and herbs",
    description: "Gochujang heat, garlic and a deep chilli broth built for slow sipping.",
  },
  {
    name: "Tonkotsu Style Ramen",
    price: "₹399",
    category: "Ramen",
    image: photo("photo-1607330289024-1535c6b4e1c1", 1100),
    alt: "Rich dark tonkotsu ramen in a black bowl",
    description: "A slow-simmered, full-bodied broth with noodles that hold their bite.",
  },

  // Asian Starters
  {
    name: "Crispy Chilli Potato",
    price: "₹229",
    category: "Asian Starters",
    image: photo("photo-1525755662778-989d0524087e", 1100),
    alt: "Crisp potato chunks glazed in a spicy sauce",
    description: "Crackling potatoes tossed in a sticky chilli glaze and sesame.",
  },
  {
    name: "Korean Fried Chicken",
    price: "₹329",
    category: "Asian Starters",
    image: photo("photo-1569058242253-92a9c755a0ec", 1100),
    alt: "Golden Korean fried chicken pieces on a banana leaf",
    description: "Double-fried, lacquered in a sweet-spicy sauce and finished with sesame.",
  },
  {
    name: "Vegetable Tempura",
    price: "₹249",
    category: "Asian Starters",
    image: photo("photo-1563245372-f21724e3856d", 1100),
    alt: "Lightly fried tempura pieces on a dark plate",
    description: "Seasonal vegetables in a feather-light batter with a crisp, clean bite.",
  },
  {
    name: "Chilli Garlic Edamame",
    price: "₹219",
    category: "Asian Starters",
    image: photo("photo-1546069901-ba9599a7e63c", 1100),
    alt: "Vibrant green edamame and fresh vegetables in a bowl",
    description: "Steamed edamame, garlic chilli oil and a pinch of flaky salt.",
  },

  // Mains
  {
    name: "Korean Rice Bowl",
    price: "₹329",
    category: "Mains",
    image: photo("photo-1590301157890-4810ed352733", 1100),
    alt: "Korean mixed rice bowl with vegetables and egg",
    description: "Layered rice, seasoned vegetables and a rich house sauce, mixed at the table.",
  },
  {
    name: "Teriyaki Vegetable Bowl",
    price: "₹349",
    category: "Mains",
    image: photo("photo-1512621776951-a57141f2eefd", 1100),
    alt: "Colourful vegetable bowl with fresh greens",
    description: "Charred vegetables, steamed rice and a glossy teriyaki reduction.",
  },
  {
    name: "Asian Stir Fry Noodles",
    price: "₹299",
    category: "Mains",
    image: photo("photo-1585032226651-759b368d7246", 1100),
    alt: "Wok-tossed stir fry noodles with vegetables",
    description: "Wok-tossed noodles, crisp vegetables and a smoky, savoury glaze.",
  },
  {
    name: "Japanese Curry Rice",
    price: "₹379",
    category: "Mains",
    image: photo("photo-1603894584373-5ac82b2ae398", 1100),
    alt: "Rich curry served with rice",
    description: "A mellow, deeply spiced curry poured over steamed rice.",
  },

  // Desserts
  {
    name: "Matcha Cheesecake",
    price: "₹249",
    category: "Desserts",
    image: photo("photo-1565958011703-44f9829ba187", 1100),
    alt: "Matcha layer cake topped with fresh berries",
    description: "Earthy matcha, a silky cream layer and a bright berry finish.",
  },
  {
    name: "Chocolate Mochi",
    price: "₹199",
    category: "Desserts",
    image: photo("photo-1590080875515-8a3a8dc5735e", 1100),
    alt: "Soft sweet rice squares with a chocolate drizzle",
    description: "Soft rice confections with a dark chocolate centre and a light cocoa dust.",
  },
  {
    name: "Japanese Pancakes",
    price: "₹229",
    category: "Desserts",
    image: photo("photo-1567620905732-2d1ec7ab7445", 1100),
    alt: "Tall stack of fluffy pancakes with syrup",
    description: "Cloud-soft pancakes, warm maple and a knob of cultured butter.",
  },

  // Drinks
  {
    name: "Yuzu Lemonade",
    price: "₹149",
    category: "Drinks",
    image: photo("photo-1556679343-c7306c1976bc", 1100),
    alt: "Iced citrus drink with lime and ice",
    description: "Sharp yuzu, cold sparkle and a salted rim. Utterly refreshing.",
  },
  {
    name: "Iced Matcha Latte",
    price: "₹189",
    category: "Drinks",
    image: photo("photo-1515823064-d6e0c04616a7", 1100),
    alt: "Ceramic cup of matcha with delicate latte art",
    description: "Ceremonial matcha whisked with milk and poured over ice.",
  },
  {
    name: "Lychee Cooler",
    price: "₹169",
    category: "Drinks",
    image: photo("photo-1497534446932-c925b458314e", 1100),
    alt: "Fruity iced cooler with lime and berries",
    description: "Lychee, citrus and crushed ice — light, floral and cooling.",
  },
];

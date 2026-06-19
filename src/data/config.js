// ---------------------------------------------------------------------------
// Restaurant-level config. Keep all "wiring" here so a future Node.js backend
// can replace these constants with values fetched from an API/env.
// ---------------------------------------------------------------------------

export const RESTAURANT = {
  name: "B&B Pizza",
  tagline: "Badhra's Favorite Pizza",
  description:
    "Hand-tossed, oven-fresh pizzas, burgers, pasta, shakes & more — 100% pure veg, made to order in Badhra. Send your order straight to us on WhatsApp.",
  establishedYear: 2022,

  // WhatsApp number in international format WITHOUT '+' or spaces.
  // 91 = India country code, followed by the 10-digit number.
  whatsappNumber: "918684039053",
  phoneDisplay: "+91 86840 39053",
  phoneDial: "+918684039053",

  address: "Loharu Road",
  city: "Badhra",
  state: "Haryana",
  postalCode: "127308",
  country: "India",
  // Google Maps link + lat/lng (approx. Badhra). Replace with the exact pin.
  mapsUrl: "https://maps.google.com/?q=B%26B+Pizza+Badhra",
  geo: { lat: 28.5485, lng: 75.9897 },

  // Customer-facing details
  pureVeg: true,
  freeDelivery: true,
  freeDeliveryAbove: 199, // ₹ — minimum order for free delivery
  avgPrepMinutes: 30,
  priceRange: "₹₹",
  currency: "₹",

  // Social ratings — wire to real review counts when available.
  rating: 4.8,
  ratingCount: 640,

  // Opening hours (24h, used for both display and JSON-LD schema).
  hours: [
    { day: "Mon – Fri", open: "11:00 AM", close: "11:00 PM" },
    { day: "Sat – Sun", open: "11:00 AM", close: "11:30 PM" },
  ],

  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
  },
};

// Lightweight, editable customer reviews (placeholder copy — swap for real ones).
export const REVIEWS = [
  {
    name: "Priya Sharma",
    location: "Badhra",
    rating: 5,
    text: "The Veg King pizza is loaded with toppings and the cheese pull is unreal. Ordered on WhatsApp and it reached hot in 25 minutes!",
  },
  {
    name: "Rahul Yadav",
    location: "Loharu Road",
    rating: 5,
    text: "Best pizza in town, hands down. Fresh dough, generous paneer, and the prices are super reasonable for the quality.",
  },
  {
    name: "Sneha Verma",
    location: "Badhra",
    rating: 5,
    text: "We order the Oreo shake and cheese garlic bread every weekend. Consistent taste every single time. Highly recommend!",
  },
  {
    name: "Amit Singh",
    location: "Charkhi Dadri",
    rating: 4,
    text: "Quick WhatsApp ordering, no app needed. The Mexican Lover pizza has the perfect amount of spice. Will order again.",
  },
];

// FAQ — quick answers customers actually ask.
export const FAQS = [
  {
    q: "How do I place an order?",
    a: "Browse the menu, tap Add on the items you want, then open your order and tap “Send Order via WhatsApp.” Your cart is pre-filled into a message — just hit send and we’ll confirm.",
  },
  {
    q: "Is everything pure vegetarian?",
    a: "Yes! B&B Pizza is 100% pure veg. Every pizza, burger, pasta and shake on our menu is vegetarian.",
  },
  {
    q: "Do you offer home delivery?",
    a: "Absolutely. We deliver across Badhra and nearby areas. Delivery is free on orders above ₹199.",
  },
  {
    q: "How long does an order take?",
    a: "Most orders are freshly prepared and delivered in about 30 minutes, depending on your location and order size.",
  },
  {
    q: "How do I pay?",
    a: "Pay on delivery by cash or UPI. We’ll confirm the total with you on WhatsApp before we start cooking.",
  },
];

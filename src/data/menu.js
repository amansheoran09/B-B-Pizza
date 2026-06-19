// ---------------------------------------------------------------------------
// Dummy menu data. Structured exactly how a backend would return it, so this
// array can later be replaced by `await fetch('/api/menu')` with no UI changes.
// Each item: { id, name, price (INR number), description, image }
// `image` -> remote photo URL. Set to null to fall back to a placeholder box.
// (Using Unsplash's on-the-fly resize params to keep thumbnails small & fast.)
// ---------------------------------------------------------------------------

// Helper: request a small, cropped thumbnail from Unsplash for fast loading.
const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=240&h=240&q=70`;

export const MENU = [
  {
    category: "Pizzas",
    items: [
      {
        id: "pz-farmhouse",
        name: "Farmhouse Pizza",
        price: 299,
        description:
          "Onion, capsicum, tomato & mushroom loaded over a cheesy hand-tossed base.",
        image: img("photo-1513104890138-7c749659a591"),
      },
      {
        id: "pz-paneer-tikka",
        name: "Paneer Tikka Pizza",
        price: 349,
        description:
          "Spiced tandoori paneer chunks, onion & a smoky makhani drizzle.",
        image: img("photo-1565299624946-b28f40a0ae38"),
      },
      {
        id: "pz-margherita",
        name: "Classic Margherita",
        price: 249,
        description:
          "The original — molten mozzarella, basil & our signature tomato sauce.",
        image: img("photo-1574071318508-1cdbab80d002"),
      },
      {
        id: "pz-peppy-paneer",
        name: "Peppy Paneer",
        price: 329,
        description:
          "Paneer, crisp capsicum & red paprika with extra cheese in every bite.",
        image: img("photo-1593560708920-61dd98c46a4e"),
      },
    ],
  },
  {
    category: "Sides",
    items: [
      {
        id: "sd-garlic-bread",
        name: "Garlic Bread",
        price: 129,
        description: "Oven-baked, buttery garlic bread with a herb seasoning.",
        image: img("photo-1573140247632-f8fd74997d5c"),
      },
      {
        id: "sd-cheesy-fries",
        name: "Cheesy Fries",
        price: 149,
        description: "Golden fries smothered in molten cheese & peri-peri dust.",
        image: img("photo-1573080496219-bb080dd4f877"),
      },
      {
        id: "sd-paneer-nuggets",
        name: "Paneer Nuggets",
        price: 159,
        description: "Crispy-fried paneer bites served with a tangy dip.",
        image: img("photo-1606755962773-d324e0a13086"),
      },
      {
        id: "sd-choco-lava",
        name: "Choco Lava Cake",
        price: 99,
        description: "Warm molten chocolate cake — the perfect sweet finish.",
        image: img("photo-1606313564200-e75d5e30476c"),
      },
    ],
  },
  {
    category: "Beverages",
    items: [
      {
        id: "bv-cold-coffee",
        name: "Cold Coffee",
        price: 119,
        description: "Thick, frothy & chilled — blended with a scoop of cream.",
        image: img("photo-1461023058943-07fcbe16d735"),
      },
      {
        id: "bv-masala-cola",
        name: "Masala Cola",
        price: 69,
        description: "Chilled cola with a desi masala twist.",
        image: img("photo-1554866585-cd94860890b7"),
      },
      {
        id: "bv-fresh-lime",
        name: "Fresh Lime Soda",
        price: 79,
        description: "Sweet & salty soda squeezed from fresh limes.",
        image: img("photo-1437418747212-8d9709afab22"),
      },
      {
        id: "bv-water",
        name: "Mineral Water",
        price: 20,
        description: "Chilled 500ml packaged drinking water.",
        image: img("photo-1560023907-5f339617ea30"),
      },
    ],
  },
];

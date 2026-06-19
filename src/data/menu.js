// ---------------------------------------------------------------------------
// B&B Pizza — full menu (transcribed from the restaurant's printed menu).
// Structured exactly how a backend would return it, so this array can later be
// replaced by `await fetch('/api/menu')` with no UI changes.
//
// Two item shapes are supported:
//   • Single price:   { id, name, price, description, image }
//   • Sized (pizzas): { id, name, sizes: [{ label, price }], description, image }
// `image` is a remote photo URL (or null -> styled placeholder box).
// ---------------------------------------------------------------------------

// Helper: request a small, cropped, fast-loading thumbnail from Unsplash.
const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=240&h=240&q=70`;

// Representative category photos (reused within a category to stay appetizing
// without mislabeling specific dishes — swap for real product shots anytime).
const PIC = {
  pizzaA: img("photo-1513104890138-7c749659a591"),
  pizzaB: img("photo-1574071318508-1cdbab80d002"),
  pizzaC: img("photo-1565299624946-b28f40a0ae38"),
  topping: img("photo-1593560708920-61dd98c46a4e"),
  burger: img("photo-1568901346375-23c9450c58cd"),
  sandwich: img("photo-1528735602780-2552fd46c7af"),
  garlic: img("photo-1573140247632-f8fd74997d5c"),
  pasta: img("photo-1551183053-bf91a1d81141"),
  noodles: img("photo-1585032226651-759b368d7246"),
  maggi: img("photo-1612929633738-8fe44f7ec841"),
  starter: img("photo-1606755962773-d324e0a13086"),
  fries: img("photo-1573080496219-bb080dd4f877"),
  coffee: img("photo-1461023058943-07fcbe16d735"),
  shake: img("photo-1572490122747-3968b75cc699"),
  mojito: img("photo-1437418747212-8d9709afab22"),
};

// Standard pizza size tiers used across the three pizza ranges.
const sizes = (r, m, l) => [
  { label: "Regular", price: r },
  { label: "Medium", price: m },
  { label: "Large", price: l },
];

export const MENU = [
  {
    category: "Simple Veg Pizzas",
    items: [
      {
        id: "pz-margherita",
        name: "Margherita",
        sizes: sizes(100, 200, 350),
        description: "Single cheese topping over our fresh-dough base.",
        image: PIC.pizzaB,
      },
      {
        id: "pz-cheese-corn",
        name: "Cheese Corn",
        sizes: sizes(100, 200, 350),
        description: "Cheese & sweet corn.",
        image: PIC.pizzaA,
      },
      {
        id: "pz-fresh-veggie",
        name: "Fresh Veggie",
        sizes: sizes(100, 200, 350),
        description: "Onion & capsicum.",
        image: PIC.pizzaC,
      },
      {
        id: "pz-cheese-paneer",
        name: "Cheese Paneer",
        sizes: sizes(100, 200, 350),
        description: "Onion & paneer.",
        image: PIC.pizzaA,
      },
    ],
  },
  {
    category: "Veg Treat Pizzas",
    items: [
      {
        id: "pz-farm-house",
        bestseller: true,
        name: "Farm House",
        sizes: sizes(150, 270, 400),
        description: "Onion, capsicum, tomato & mushroom.",
        image: PIC.pizzaC,
      },
      {
        id: "pz-hot-spicy",
        spicy: true,
        name: "Hot 'N' Spicy",
        sizes: sizes(150, 270, 400),
        description: "Onion, capsicum, tomato & jalapeno.",
        image: PIC.pizzaB,
      },
      {
        id: "pz-mix-veg",
        name: "Mix Veg Pizza",
        sizes: sizes(150, 270, 400),
        description: "Onion, capsicum, tomato, paneer & corn.",
        image: PIC.pizzaA,
      },
      {
        id: "pz-tangy-paneer",
        name: "Tangy Paneer",
        sizes: sizes(150, 270, 400),
        description: "Paneer, capsicum, red pepper & onion.",
        image: PIC.pizzaC,
      },
      {
        id: "pz-makhani",
        name: "Makhani Pizza",
        sizes: sizes(150, 270, 400),
        description: "Onion, capsicum, paneer & black olive.",
        image: PIC.pizzaB,
      },
    ],
  },
  {
    category: "Veg Special Pizzas",
    items: [
      {
        id: "pz-triple-cheezy",
        bestseller: true,
        name: "Triple Cheezy Veggie",
        sizes: sizes(199, 349, 549),
        description:
          "Onion, tomato, mushroom, jalapeno, extra cheese & chipotle cheese.",
        image: PIC.pizzaA,
      },
      {
        id: "pz-zesty-veg",
        name: "Zesty Veg",
        sizes: sizes(199, 349, 549),
        description:
          "Black olives, onion, capsicum, mushroom, tomato & red paprika.",
        image: PIC.pizzaB,
      },
      {
        id: "pz-mexican-lover",
        spicy: true,
        name: "Mexican Lover",
        sizes: sizes(199, 349, 549),
        description: "Onion, capsicum, tomato, red paprika & jalapeno.",
        image: PIC.pizzaC,
      },
      {
        id: "pz-paneer-tikka",
        bestseller: true,
        name: "Paneer Tikka",
        sizes: sizes(199, 349, 549),
        description:
          "Onion, capsicum, paneer, jalapeno, red paprika & tandoori sauce.",
        image: PIC.pizzaA,
      },
      {
        id: "pz-veg-king",
        bestseller: true,
        name: "Veg King",
        sizes: sizes(199, 349, 549),
        description: "Onion, tomato, capsicum, mushroom, jalapeno & pineapple.",
        image: PIC.pizzaB,
      },
      {
        id: "pz-veg-queen",
        name: "Veg Queen",
        sizes: sizes(199, 349, 549),
        description:
          "Black olives, onion, paneer, capsicum, tomato, golden corn & jalapeno.",
        image: PIC.pizzaC,
      },
    ],
  },
  {
    category: "Topping Pizzas",
    items: [
      {
        id: "tp-tomato",
        name: "Tomato Pizza",
        price: 80,
        description: "Single-topping pizza.",
        image: PIC.topping,
      },
      {
        id: "tp-onion",
        name: "Onion Pizza",
        price: 80,
        description: "Single-topping pizza.",
        image: PIC.topping,
      },
      {
        id: "tp-capsicum",
        name: "Capsicum Pizza",
        price: 80,
        description: "Single-topping pizza.",
        image: PIC.topping,
      },
      {
        id: "tp-golden-corn",
        name: "Golden Corn Pizza",
        price: 90,
        description: "Single-topping pizza.",
        image: PIC.topping,
      },
      {
        id: "tp-paneer",
        name: "Paneer Pizza",
        price: 90,
        description: "Single-topping pizza.",
        image: PIC.topping,
      },
      {
        id: "tp-onion-capsicum",
        name: "Onion + Capsicum Pizza",
        price: 100,
        description: "Double-topping pizza.",
        image: PIC.topping,
      },
      {
        id: "tp-onion-paneer",
        name: "Onion + Paneer Pizza",
        price: 100,
        description: "Double-topping pizza.",
        image: PIC.topping,
      },
      {
        id: "tp-corn-capsicum",
        name: "Corn + Capsicum Pizza",
        price: 100,
        description: "Double-topping pizza.",
        image: PIC.topping,
      },
    ],
  },
  {
    category: "Add-Ons",
    items: [
      {
        id: "ad-topping",
        name: "Any Topping",
        sizes: sizes(20, 30, 40),
        description: "Add an extra veg topping to any pizza.",
        image: PIC.topping,
      },
      {
        id: "ad-cheese",
        name: "Extra Cheese",
        sizes: sizes(30, 50, 70),
        description: "Extra layer of melty cheese.",
        image: PIC.pizzaA,
      },
    ],
  },
  {
    category: "Burgers",
    items: [
      {
        id: "bg-aloo-tikki",
        name: "Aloo Tikki Burger",
        price: 50,
        description: "Crisp potato patty with fresh veggies.",
        image: PIC.burger,
      },
      {
        id: "bg-veg",
        name: "Veg Burger",
        price: 60,
        description: "Classic veg patty burger.",
        image: PIC.burger,
      },
      {
        id: "bg-makhani-burst",
        name: "Makhani Burst Burger",
        price: 70,
        description: "Loaded with creamy makhani flavour.",
        image: PIC.burger,
      },
      {
        id: "bg-paneer-chilli-lava",
        spicy: true,
        name: "Paneer Chilli Lava Burger",
        price: 80,
        description: "Spicy paneer patty with a chilli kick.",
        image: PIC.burger,
      },
      {
        id: "bg-double-decker",
        name: "Double Decker",
        price: 90,
        description: "Two stacked patties for a big appetite.",
        image: PIC.burger,
      },
    ],
  },
  {
    category: "Sandwiches",
    items: [
      {
        id: "sw-cheese-grilled",
        name: "Cheese Grilled Sandwich",
        price: 80,
        description: "Grilled & loaded with melty cheese.",
        image: PIC.sandwich,
      },
      {
        id: "sw-tandoori-grilled",
        name: "Tandoori Grilled Sandwich",
        price: 90,
        description: "Smoky tandoori-spiced grilled sandwich.",
        image: PIC.sandwich,
      },
      {
        id: "sw-makhani-grilled",
        name: "Makhani Grilled Sandwich",
        price: 90,
        description: "Creamy makhani filling, grilled crisp.",
        image: PIC.sandwich,
      },
      {
        id: "sw-paneer-loaded",
        name: "Paneer Loaded Sandwich",
        price: 100,
        description: "Generously loaded with spiced paneer.",
        image: PIC.sandwich,
      },
    ],
  },
  {
    category: "Garlic Bread",
    items: [
      {
        id: "gb-sticks",
        name: "Garlic Bread Sticks with Dip",
        price: 80,
        description: "Oven-baked garlic sticks served with a dip.",
        image: PIC.garlic,
      },
      {
        id: "gb-cheese",
        bestseller: true,
        name: "Cheese Garlic Bread with Dip",
        price: 90,
        description: "Cheesy garlic bread with a dip.",
        image: PIC.garlic,
      },
      {
        id: "gb-stuffed",
        name: "Stuffed Garlic Bread with Dip",
        price: 100,
        description: "Stuffed & cheesy, served with a dip.",
        image: PIC.garlic,
      },
    ],
  },
  {
    category: "Pasta",
    items: [
      {
        id: "ps-red",
        name: "Red Sauce Pasta",
        price: 90,
        description: "Tangy tomato red-sauce pasta.",
        image: PIC.pasta,
      },
      {
        id: "ps-white",
        name: "White Sauce Pasta",
        price: 100,
        description: "Creamy white-sauce pasta.",
        image: PIC.pasta,
      },
      {
        id: "ps-mix",
        name: "Mix Sauce Pasta",
        price: 110,
        description: "Best of red & white sauces combined.",
        image: PIC.pasta,
      },
      {
        id: "ps-makhani",
        name: "Makhani Sauce Pasta",
        price: 120,
        description: "Rich, creamy makhani-sauce pasta.",
        image: PIC.pasta,
      },
    ],
  },
  {
    category: "Noodles",
    items: [
      {
        id: "nd-veg",
        name: "Veg Noodles",
        price: 90,
        description: "Stir-fried noodles with veggies.",
        image: PIC.noodles,
      },
      {
        id: "nd-halka",
        name: "Halka Noodles",
        price: 100,
        description: "Lightly seasoned noodles.",
        image: PIC.noodles,
      },
      {
        id: "nd-chilli-garlic",
        spicy: true,
        name: "Chilli Garlic Noodles",
        price: 100,
        description: "Spicy chilli-garlic tossed noodles.",
        image: PIC.noodles,
      },
      {
        id: "nd-paneer",
        name: "Paneer Noodles",
        price: 110,
        description: "Noodles loaded with paneer.",
        image: PIC.noodles,
      },
    ],
  },
  {
    category: "Maggi",
    items: [
      {
        id: "mg-masala",
        name: "Masala Maggi",
        price: 50,
        description: "Classic spiced masala Maggi.",
        image: PIC.maggi,
      },
      {
        id: "mg-cheese",
        name: "Cheese Maggi",
        price: 60,
        description: "Maggi topped with melty cheese.",
        image: PIC.maggi,
      },
      {
        id: "mg-tandoori",
        name: "Tandoori Maggi",
        price: 60,
        description: "Smoky tandoori-flavoured Maggi.",
        image: PIC.maggi,
      },
      {
        id: "mg-makhani",
        name: "Makhani Maggi",
        price: 70,
        description: "Creamy makhani-style Maggi.",
        image: PIC.maggi,
      },
      {
        id: "mg-cheese-paneer",
        name: "Cheese Paneer Maggi",
        price: 70,
        description: "Loaded with cheese & paneer.",
        image: PIC.maggi,
      },
    ],
  },
  {
    category: "Starters",
    items: [
      {
        id: "st-sweet-corn-chaat",
        name: "Sweet Corn Chaat",
        price: 100,
        description: "Tangy, spiced sweet corn chaat.",
        image: PIC.starter,
      },
      {
        id: "st-chilli-potato",
        name: "Chilli Potato",
        price: 120,
        description: "Crispy potato tossed in chilli sauce.",
        image: PIC.starter,
      },
      {
        id: "st-paneer-salad",
        name: "Paneer Salad",
        price: 140,
        description: "Fresh salad with paneer chunks.",
        image: PIC.starter,
      },
      {
        id: "st-chilli-paneer",
        bestseller: true,
        spicy: true,
        name: "Chilli Paneer",
        price: 150,
        description: "Paneer tossed in spicy chilli sauce.",
        image: PIC.starter,
      },
    ],
  },
  {
    category: "Fries",
    items: [
      {
        id: "fr-classic",
        name: "Classic Fries",
        price: 80,
        description: "Golden, crispy salted fries.",
        image: PIC.fries,
      },
      {
        id: "fr-peri-peri",
        spicy: true,
        name: "Peri-Peri Fries",
        price: 100,
        description: "Fries dusted with spicy peri-peri.",
        image: PIC.fries,
      },
      {
        id: "fr-cheese",
        name: "Cheese Fries",
        price: 110,
        description: "Fries smothered in molten cheese.",
        image: PIC.fries,
      },
    ],
  },
  {
    category: "Coffee",
    items: [
      {
        id: "cf-hot",
        name: "Hot Coffee",
        price: 40,
        description: "Freshly brewed hot coffee.",
        image: PIC.coffee,
      },
      {
        id: "cf-cold",
        bestseller: true,
        name: "Cold Coffee",
        price: 50,
        description: "Thick, frothy & chilled.",
        image: PIC.coffee,
      },
      {
        id: "cf-caramel",
        name: "Caramel Cold Coffee",
        price: 70,
        description: "Cold coffee with caramel.",
        image: PIC.coffee,
      },
      {
        id: "cf-chocolate",
        name: "Chocolate Cold Coffee",
        price: 70,
        description: "Cold coffee with rich chocolate.",
        image: PIC.coffee,
      },
      {
        id: "cf-icecream",
        name: "Cold Coffee with Ice Cream",
        price: 70,
        description: "Topped with a scoop of ice cream.",
        image: PIC.coffee,
      },
    ],
  },
  {
    category: "Milk Shakes",
    items: [
      {
        id: "ms-vanilla",
        name: "Vanilla Milk Shake",
        price: 70,
        description: "Classic creamy vanilla shake.",
        image: PIC.shake,
      },
      {
        id: "ms-strawberry",
        name: "Strawberry Milk Shake",
        price: 70,
        description: "Fresh strawberry shake.",
        image: PIC.shake,
      },
      {
        id: "ms-butterscotch",
        name: "Butterscotch Milk Shake",
        price: 70,
        description: "Sweet butterscotch shake.",
        image: PIC.shake,
      },
      {
        id: "ms-paan",
        name: "Paan Milk Shake",
        price: 70,
        description: "Refreshing desi paan-flavoured shake.",
        image: PIC.shake,
      },
      {
        id: "ms-blueberry",
        name: "Blueberry Milk Shake",
        price: 70,
        description: "Fruity blueberry shake.",
        image: PIC.shake,
      },
      {
        id: "ms-black-current",
        name: "Black Current Milk Shake",
        price: 80,
        description: "Tangy black-current shake.",
        image: PIC.shake,
      },
      {
        id: "ms-oreo",
        bestseller: true,
        name: "Oreo Milk Shake",
        price: 80,
        description: "Loaded with crushed Oreo.",
        image: PIC.shake,
      },
      {
        id: "ms-kitkat",
        name: "Kitkat Milk Shake",
        price: 80,
        description: "Chocolatey Kitkat shake.",
        image: PIC.shake,
      },
    ],
  },
  {
    category: "Mojito",
    items: [
      {
        id: "mj-mint",
        name: "Mint Mojito",
        price: 60,
        description: "Cool & refreshing mint mojito.",
        image: PIC.mojito,
      },
      {
        id: "mj-blueberry",
        name: "Blueberry Mojito",
        price: 60,
        description: "Fruity blueberry mojito.",
        image: PIC.mojito,
      },
      {
        id: "mj-blue-curaco",
        name: "Blue Curaco",
        price: 60,
        description: "Vibrant blue citrus cooler.",
        image: PIC.mojito,
      },
      {
        id: "mj-green-apple",
        name: "Green Apple",
        price: 60,
        description: "Crisp green-apple mojito.",
        image: PIC.mojito,
      },
      {
        id: "mj-spicy-lemonade",
        name: "Spicy Lemonade",
        price: 60,
        description: "Zesty lemonade with a spicy twist.",
        image: PIC.mojito,
      },
      {
        id: "mj-lemon-ice-tea",
        name: "Lemon Ice Tea",
        price: 70,
        description: "Chilled lemon iced tea.",
        image: PIC.mojito,
      },
    ],
  },
];

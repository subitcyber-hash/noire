export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "starters" | "mains" | "desserts" | "beverages";
  image?: string;
  signature?: boolean;
  vegetarian?: boolean;
}

export const menuCategories = [
  { id: "all", label: "All" },
  { id: "starters", label: "Starters" },
  { id: "mains", label: "Main Courses" },
  { id: "desserts", label: "Desserts" },
  { id: "beverages", label: "Beverages" },
] as const;

export type CategoryId = (typeof menuCategories)[number]["id"];

export const menu: MenuItem[] = [
  // ---------- Starters ----------
  {
    id: "s1",
    name: "Charred Fattoush",
    description:
      "Crisp romaine, cucumber and radish, toasted pita, pomegranate molasses and a dusting of sumac.",
    price: 18,
    category: "starters",
    image: "/images/gallery-4.jpg",
    signature: true,
    vegetarian: true,
  },
  {
    id: "s2",
    name: "Crisp Vegetable Spring Rolls",
    description:
      "Hand-rolled and fried to order, with sweet chilli, whipped yoghurt and fine herb threads.",
    price: 15,
    category: "starters",
    image: "/images/gallery-5.jpg",
    signature: true,
    vegetarian: true,
  },
  {
    id: "s3",
    name: "Wagyu Tartare",
    description:
      "Hand-cut wagyu, smoked egg yolk, crispy shallot and sourdough crisps.",
    price: 26,
    category: "starters",
  },
  {
    id: "s4",
    name: "Charred Leek Velouté",
    description:
      "Silky leek soup, chive oil, crème fraîche and toasted brioche crumbs.",
    price: 14,
    category: "starters",
    vegetarian: true,
  },

  // ---------- Mains ----------
  {
    id: "m1",
    name: "Slow-Braised Lamb Shank",
    description:
      "Eight hours in a spiced tomato glaze, served over saffron rice with charred peppers and toasted almonds.",
    price: 42,
    category: "mains",
    image: "/images/gallery-3.jpg",
    signature: true,
  },
  {
    id: "m2",
    name: "Wild Sea Bass",
    description:
      "Line-caught sea bass, fennel purée, saffron velouté and sea herbs.",
    price: 38,
    category: "mains",
  },
  {
    id: "m3",
    name: "Braised Short Rib for Two",
    description:
      "Slow-cooked beef rib in a deep spiced jus with turmeric rice, crisp shallots and house pickles. Carved tableside.",
    price: 96,
    category: "mains",
    image: "/images/kitchen.jpg",
    signature: true,
  },
  {
    id: "m4",
    name: "Roasted Whole Chicken",
    description:
      "Free-range chicken, garlic-thyme butter, truffle pomme purée and pan juices.",
    price: 34,
    category: "mains",
  },
  {
    id: "m5",
    name: "Grilled Quail",
    description:
      "Marinated quail, smoked bacon lardons, glazed roots and jus gras.",
    price: 36,
    category: "mains",
  },
  {
    id: "m6",
    name: "Ricotta & Sage Agnolotti",
    description:
      "Hand-rolled pasta, whipped ricotta, crisp sage and brown butter. Vegetarian.",
    price: 28,
    category: "mains",
    vegetarian: true,
  },

  // ---------- Desserts ----------
  {
    id: "d1",
    name: "The NOIRÉ Chocolate Sphere",
    description:
      "Dark chocolate dome melted tableside over salted caramel heart and cocoa nib.",
    price: 16,
    category: "desserts",
    vegetarian: true,
  },
  {
    id: "d2",
    name: "Tahitian Vanilla Crème Brûlée",
    description: "Classic vanilla custard, caramelized sugar crust and almond tuile.",
    price: 13,
    category: "desserts",
    vegetarian: true,
  },
  {
    id: "d3",
    name: "Caramelized Banana Tart",
    description:
      "Puff pastry, rum-caramel banana, chocolate crisps and brown sugar cream.",
    price: 14,
    category: "desserts",
    vegetarian: true,
  },
  {
    id: "d4",
    name: "Profiteroles au Chocolat",
    description:
      "Choux pastry, Madagascar vanilla ice cream, warm chocolate sauce and berries.",
    price: 14,
    category: "desserts",
    vegetarian: true,
  },

  // ---------- Beverages ----------
  {
    id: "b1",
    name: "NOIRÉ Signature Martini",
    description:
      "Small-batch gin, dry vermouth, olive brine and a grapefruit twist, served ice cold.",
    price: 17,
    category: "beverages",
    signature: true,
  },
  {
    id: "b2",
    name: "Smoked Old Fashioned",
    description:
      "Bourbon, demerara, aromatic bitters and applewood smoke, finished tableside.",
    price: 18,
    category: "beverages",
  },
  {
    id: "b3",
    name: "Sommelier's Wine Pairing",
    description:
      "Three pours chosen nightly by our sommelier to accompany the tasting menu.",
    price: 55,
    category: "beverages",
  },
  {
    id: "b4",
    name: "House Botanical Lemonade",
    description:
      "Pressed lemon, elderflower, rosemary and soda — also available alcohol-free at the bar.",
    price: 9,
    category: "beverages",
  },
];
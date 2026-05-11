export interface PricingItem {
  label: string;
  price: string;
}

export interface PricingCard {
  id: string;
  title: string;
  icon: string;
  accentColor: string;
  items: PricingItem[];
}

export const pricingData: PricingCard[] = [
  {
    id: "coin-games",
    title: "Coin Games",
    icon: "🪙",
    accentColor: "#ffd700",
    items: [
      { label: "6 Coins", price: "₹49" },
      { label: "12 Coins", price: "₹89" },
      { label: "20 Coins", price: "₹149" },
    ],
  },
  {
    id: "ps5",
    title: "PS5",
    icon: "🎮",
    accentColor: "#e2e8f0",
    items: [
      { label: "30 Minutes", price: "₹99" },
      { label: "60 Minutes", price: "₹149" },
      { label: "Extra Controller", price: "₹49" },
    ],
  },
  {
    id: "ps4",
    title: "PS4",
    icon: "🕹️",
    accentColor: "#3b82f6",
    items: [
      { label: "30 Minutes", price: "₹79" },
      { label: "60 Minutes", price: "₹119" },
      { label: "Extra Controller", price: "₹49" },
    ],
  },
  {
    id: "ps3",
    title: "PS3",
    icon: "🎯",
    accentColor: "#a855f7",
    items: [
      { label: "30 Minutes", price: "₹59" },
      { label: "60 Minutes", price: "₹89" },
      { label: "Extra Controller", price: "₹39" },
    ],
  },
  {
    id: "pool",
    title: "Pool",
    icon: "🎱",
    accentColor: "#22c55e",
    items: [
      { label: "30 Minutes", price: "₹99" },
      { label: "60 Minutes", price: "₹149" },
    ],
  },
  {
    id: "foosball",
    title: "Foosball",
    icon: "⚽",
    accentColor: "#f97316",
    items: [
      { label: "2 Players", price: "₹59" },
      { label: "15 Min or 15 Rounds", price: "" },
    ],
  },
  {
    id: "board-games",
    title: "Board Games",
    icon: "♟️",
    accentColor: "#ec4899",
    items: [{ label: "30 Minutes", price: "₹49" }],
  },
];

export const CONTACT = {
  phone: "+918510064030",
  phoneDisplay: "85100-64030",
  whatsapp: "https://wa.me/918510064030",
  email: "Gamersacademy26@gmail.com",
  address: "A-10, 2nd Floor, Shiv Vihar",
  landmark: "Near Vishal Mega Mart",
};

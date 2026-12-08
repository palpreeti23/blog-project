// The categories a fresh database starts with.
// Posts may only use a category that exists in the categories collection.

const photo = (id) => `https://images.unsplash.com/photo-${id}?w=900&q=80&auto=format&fit=crop`;

export const defaultCategories = [
  {
    name: "Technology",
    description: "Software, gadgets and the ideas shaping how we build.",
    icon: "laptop",
    color: "#2563eb",
    image: photo("1518770660439-4636190af475"),
  },
  {
    name: "Travel",
    description: "Slow journeys, hidden corners and practical trip notes.",
    icon: "plane",
    color: "#059669",
    image: photo("1488646953014-85cb44e25828"),
  },
  {
    name: "Music",
    description: "Live shows, records and the craft behind the sound.",
    icon: "music",
    color: "#9333ea",
    image: photo("1511379938547-c1f69419868d"),
  },
  {
    name: "Health",
    description: "Movement, sleep and habits for a steadier life.",
    icon: "heart",
    color: "#e11d48",
    image: photo("1571019613454-1cb2f99b2d8b"),
  },
  {
    name: "Design",
    description: "Type, colour, layout and the thinking behind good work.",
    icon: "brush",
    color: "#d97706",
    image: photo("1561070791-2526d30994b5"),
  },
  {
    name: "Lifestyle",
    description: "Homes, routines and small things that make days better.",
    icon: "leaf",
    color: "#0d9488",
    image: photo("1506126613408-eca07ce68773"),
  },
  {
    name: "Business",
    description: "Careers, teams and building something that lasts.",
    icon: "briefcase",
    color: "#4f46e5",
    image: photo("1454165804606-c3d57bc86b40"),
  },
  {
    name: "Food",
    description: "Recipes, kitchens and the stories on our plates.",
    icon: "utensils",
    color: "#ea580c",
    image: photo("1504674900247-0877df9cc836"),
  },
];

export const dropdownRoutes = [
  {
    path: "/menu/starters",
    title: "Starters",
    description:
      "Explore light bites and signature starters to kick off your meal.",
    cta: "Browse Starters",
    to: "/menu",
  },
  {
    path: "/menu/main-course",
    title: "Main Course",
    description:
      "Discover rich and satisfying mains curated for every appetite.",
    cta: "See Main Course",
    to: "/menu",
  },
  {
    path: "/menu/biryani",
    title: "Biryani",
    description:
      "Aromatic biryani selections with authentic flavor and spice balance.",
    cta: "View Biryani",
    to: "/menu",
  },
  {
    path: "/menu/desserts",
    title: "Desserts",
    description: "Sweet endings crafted to complete your Delicial experience.",
    cta: "Open Desserts",
    to: "/menu",
  },
  {
    path: "/menu/beverages",
    title: "Beverages",
    description: "Refreshing drinks to pair perfectly with your meal choices.",
    cta: "See Beverages",
    to: "/menu",
  },
  {
    path: "/menu/salads",
    title: "Salads",
    description: "Fresh and vibrant salad options for lighter dining.",
    cta: "View Salads",
    to: "/menu",
  },
  {
    path: "/reservation/book-table",
    title: "Book Table",
    description: "Reserve your preferred slot in a few simple steps.",
    cta: "Start Reservation",
    to: "/reservation",
  },
  {
    path: "/reservation/private-dining",
    title: "Private Dining",
    description:
      "Plan an intimate private dining experience with custom preferences.",
    cta: "Request Private Dining",
    to: "/reservation",
  },
  {
    path: "/reservation/group-booking",
    title: "Group Booking",
    description:
      "Book larger tables for family events, teams, and celebrations.",
    cta: "Book For Group",
    to: "/reservation",
  },
];

export const dropdownRouteByPath = Object.fromEntries(
  dropdownRoutes.map((item) => [item.path, item]),
);

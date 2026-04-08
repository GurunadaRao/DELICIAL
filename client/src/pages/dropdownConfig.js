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
    path: "/checkout/order-summary",
    title: "Order Summary",
    description:
      "Review your selected items and pricing before confirming payment.",
    cta: "Go To Checkout",
    to: "/Payment",
  },
  {
    path: "/checkout/address",
    title: "Address",
    description:
      "Provide accurate delivery details for a smooth order experience.",
    cta: "Add Address",
    to: "/Payment",
  },
  {
    path: "/checkout/payment-method",
    title: "Payment Method",
    description:
      "Choose a secure payment option and complete your order quickly.",
    cta: "Choose Payment",
    to: "/Payment",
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
  {
    path: "/about/our-story",
    title: "Our Story",
    description:
      "Learn how Delicial was built around flavor, hospitality, and quality.",
    cta: "Read About Us",
    to: "/about",
  },
  {
    path: "/about/chefs",
    title: "Chefs",
    description: "Meet the culinary team behind Delicial's signature dishes.",
    cta: "Meet Our Team",
    to: "/about",
  },
  {
    path: "/about/kitchen-standards",
    title: "Kitchen Standards",
    description:
      "See the hygiene and consistency standards we follow every day.",
    cta: "View Standards",
    to: "/about",
  },
  {
    path: "/contact/email-support",
    title: "Email Support",
    description:
      "Need help? Reach out and our support team will assist you quickly.",
    cta: "Open Contact Page",
    to: "/contact",
  },
  {
    path: "/contact/phone",
    title: "Phone",
    description:
      "Call us for immediate support related to orders and reservations.",
    cta: "Contact Now",
    to: "/contact",
  },
  {
    path: "/contact/location",
    title: "Location",
    description: "Find us in the city and plan your visit with ease.",
    cta: "Get Location Info",
    to: "/contact",
  },
];

export const dropdownRouteByPath = Object.fromEntries(
  dropdownRoutes.map((item) => [item.path, item]),
);

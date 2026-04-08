const faqCorpus = [
  {
    id: "faq-menu-spicy",
    topic: "menu",
    keywords: ["spicy", "hot", "chilli", "chili"],
    answer:
      "For spicy choices, try filtering menu cards by spicy tags and explore options like Chicken 65 and other chef specials.",
    citation: "Menu recommendations policy v1",
  },
  {
    id: "faq-offers",
    topic: "offers",
    keywords: ["offer", "discount", "deal", "coupon"],
    answer:
      "Current highlight offers are shown on the Menu page banner. You can apply eligible offers during checkout.",
    citation: "Promotions guide v1",
  },
  {
    id: "faq-reservation",
    topic: "reservation",
    keywords: ["reserve", "reservation", "table", "slot", "booking"],
    answer:
      "Use the Reservation page multi-step form to pick date, time, guest count, and occasion. Confirmation is shown after submission.",
    citation: "Reservation flow guide v1",
  },
  {
    id: "faq-checkout",
    topic: "checkout",
    keywords: ["checkout", "payment", "pay", "order"],
    answer:
      "Add items from product pages, then continue from Checkout in the navbar. Review totals and complete payment on the Payment page.",
    citation: "Checkout flow guide v1",
  },
  {
    id: "faq-contact",
    topic: "contact",
    keywords: ["contact", "support", "help", "phone", "email"],
    answer:
      "You can submit queries from the Contact page. For booking issues, include your preferred date, time, and phone number.",
    citation: "Support response playbook v1",
  },
];

function scoreFaq(message, faq) {
  const normalized = message.toLowerCase();
  return faq.keywords.reduce(
    (score, keyword) => score + (normalized.includes(keyword) ? 1 : 0),
    0,
  );
}

function resolveBestAnswer(message) {
  const scored = faqCorpus
    .map((faq) => ({ faq, score: scoreFaq(message, faq) }))
    .sort((a, b) => b.score - a.score);

  if (!scored.length || scored[0].score === 0) {
    return {
      answer:
        "I can help with menu suggestions, offers, reservations, checkout, and support queries. Please share a bit more detail.",
      citations: ["Delicial assistant base response v1"],
      confidenceScore: 0.4,
    };
  }

  return {
    answer: scored[0].faq.answer,
    citations: [scored[0].faq.citation],
    confidenceScore: Math.min(0.95, 0.6 + scored[0].score * 0.1),
  };
}

export const chatService = {
  reply(message) {
    return resolveBestAnswer(message);
  },
};

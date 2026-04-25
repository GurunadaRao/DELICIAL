import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import { productService } from "../application/services";

const fallbackSpecialDishes = [
  {
    name: "Truffle Pasta",
    description:
      "Creamy black truffle sauce on homemade pasta, spinach, and parmesan.",
    image:
      "https://www.tastingtable.com/img/gallery/irresistible-classic-truffle-cream-pasta-recipe/l-intro-1693236827.jpg",
  },
  {
    name: "Wood-Fired Pizza",
    description: "Classic margherita with San Marzano tomatoes and mozzarella.",
    image:
      "https://popmenucloud.com/cdn-cgi/image/width%3D1200%2Cheight%3D1200%2Cfit%3Dscale-down%2Cformat%3Dauto%2Cquality%3D60/pwxhmyfv/ff08ff76-82fc-4acd-b225-d03fb6b82b1f.jpg",
  },
  {
    name: "Grilled Salmon",
    description:
      "Salmon fillet with lemon-dill sauce and veggies, served with rice.",
    image:
      "https://www.budgetbytes.com/wp-content/uploads/2024/06/Grilled-Salmon-Overhead.jpg",
  },
  {
    name: "Signature Burger",
    description:
      "Juicy beef patty, cheddar, house sauce, brioche bun, and fries.",
    image:
      "https://images.squarespace-cdn.com/content/v1/5e808519a84d1844d8eb1aaf/1667831894344-ZHSRT08V5H7DH7F0HU2Y/shutterstock_1457602919-scaled-e1646652249561.jpg?format=1500w",
  },
  {
    name: "Vegan Buddha Bowl",
    description:
      "Quinoa, roasted veggies, tahini dressing, fresh herbs, and hummus.",
    image:
      "https://cdn.loveandlemons.com/wp-content/uploads/2020/06/IMG_25456.jpg",
  },
  {
    name: "Chicken Parmesan",
    description: "Breaded chicken, marinara, mozzarella, spaghetti, and sauce.",
    image:
      "https://www.southernliving.com/thmb/rQaGDkAPGa_MeU4eglrAaeuexjg=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/southern-living-chicken-parmesan-ddmfs-0047-fe218cb392784e79bfb4bb586685d6f9.jpg",
  },
  {
    name: "Seafood Risotto",
    description:
      "Creamy risotto with shrimp, scallops, and herbs, finished with parmesan.",
    image:
      "https://www.dimasharif.com/wp-content/uploads/2017/03/seafood-risotto-1.jpg",
  },
  {
    name: "Lamb Chops",
    description:
      "Grilled lamb chops with rosemary and garlic, served with smashed potatoes.",
    image:
      "https://d21klxpge3tttg.cloudfront.net/wp-content/uploads/2022/06/Greek-Grilled-Lamb-Chops-with-Smashed-Potatoes.jpg",
  },
  {
    name: "Stuffed Peppers",
    description:
      "Bell peppers stuffed with rice, veggies, and cheese, served with sauce.",
    image:
      "https://www.healthygreenkitchen.com/wp-content/uploads/2023/07/stuffed-bell-peppers-feature.jpg",
  },
  {
    name: "Chocolate Lava Cake",
    description:
      "Warm chocolate cake with a gooey molten center, served with ice cream.",
    image:
      "https://www.melskitchencafe.com/wp-content/uploads/2023/01/updated-lava-cakes7.jpg",
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    text: "Pre-ordering was so easy! The food was delicious and the table was ready when we arrived.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Arjun Patel",
    text: "Loved the special dishes and the quick delivery. Will definitely order again!",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
  },
  {
    name: "Sneha Rao",
    text: "The takeaway service is super smooth. The staff is friendly and the ambiance is great!",
    image: "https://randomuser.me/api/portraits/women/47.jpg",
  },
];

const extensions = [
  {
    title: "Express Pickup",
    description:
      "Schedule your pickup window and collect your order without waiting in line.",
    image:
      "https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji/color/svg/1F4E6.svg",
    cta: "Plan Pickup",
    link: "/menu",
  },
  {
    title: "Table Reservation+",
    description:
      "Lock preferred seats, share guest notes, and receive priority-ready table alerts.",
    image:
      "https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji/color/svg/1F37D.svg",
    cta: "Reserve Table",
    link: "/reservation",
  },
  {
    title: "Party Orders",
    description:
      "Build event-size meal packs with coordinated delivery for family and office gatherings.",
    image:
      "https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji/color/svg/1F389.svg",
    cta: "Start Party Order",
    link: "/payment",
  },
];

const extensionShowcase = {
  title: "Smart Dining",
  subtitle: "Personalized support from order to table",
  description:
    "Plug in your own illustration on the left and use this content area to highlight your new feature launch, benefit details, and conversion action.",
  illustration: "/Lunch time-amico.svg",
  points: [
    "Custom preference-based meal suggestions",
    "Priority table updates and booking reminders",
    "One-tap reorders for favorite dishes",
  ],
};

function Home() {
  const [current, setCurrent] = useState(0);
  const [specialDishes, setSpecialDishes] = useState(fallbackSpecialDishes);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const fetchFeaturedDishes = async () => {
      try {
        const products = await productService.getFeaturedProducts(10);

        if (products.length > 0) {
          const mapped = products.map((item) => ({
            _id: item._id,
            name: item.name,
            description: item.description,
            image: item.image,
            category: item.category,
          }));
          setSpecialDishes(mapped);
          return;
        }
      } catch (error) {
        console.error("Failed to load featured dishes:", error);
      }

      setSpecialDishes(fallbackSpecialDishes);
    };

    fetchFeaturedDishes();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % specialDishes.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [specialDishes.length]);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const prevDish = () =>
    setCurrent((current - 1 + specialDishes.length) % specialDishes.length);
  const nextDish = () => setCurrent((current + 1) % specialDishes.length);

  const categoryPills = [
    ...new Set(specialDishes.map((dish) => dish.category).filter(Boolean)),
  ];

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 relative">
      <Navbar />

      <section className="pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8 lg:p-10 shadow-sm"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900 mb-5">
              <motion.img
                src="https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji/color/svg/2728.svg"
                alt="Sparkles"
                className="w-4 h-4"
                animate={{ rotate: [0, 12, -8, 0], scale: [1, 1.08, 1] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              Refined Flavor, Modern Service
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900 leading-tight">
              Delicial Brings
              <span className="text-red-600"> premium dining </span>
              to your everyday moments.
            </h1>

            <p className="mt-5 text-stone-600 text-base sm:text-lg max-w-xl">
              Explore chef-picked meals, smart pre-orders, and swift delivery.
              Designed for busy days and special nights.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <NavLink
                to="/menu"
                className="inline-flex items-center justify-center rounded-xl bg-red-600 px-5 py-3 text-white font-semibold hover:bg-red-700 transition"
              >
                Browse Menu
              </NavLink>
              <NavLink
                to="/menu"
                className="inline-flex items-center justify-center rounded-xl border border-stone-300 bg-white px-5 py-3 text-stone-700 font-semibold hover:bg-stone-100 transition"
              >
                Today's Specials
              </NavLink>
            </div>

            {categoryPills.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {categoryPills.slice(0, 6).map((category) => (
                  <span
                    key={category}
                    className="rounded-full bg-stone-100 px-3 py-1 text-xs text-stone-700 border border-stone-200"
                  >
                    {category}
                  </span>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-3xl border border-black/10 bg-white p-4 sm:p-5 shadow-sm overflow-hidden"
          >
            <div className="relative overflow-hidden rounded-2xl">
              <div
                className="flex items-stretch transition-transform duration-500"
                style={{ transform: `translateX(-${current * 100}%)` }}
              >
                {specialDishes.map((dish, idx) => (
                  <article
                    key={dish._id || idx}
                    className="w-full flex-shrink-0"
                  >
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-56 sm:h-72 lg:h-[360px] object-cover"
                    />
                    <div className="p-4 sm:p-5 bg-white border-x border-b border-stone-100">
                      <h3 className="text-xl sm:text-2xl font-semibold text-stone-900">
                        {dish.name}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base text-stone-600 line-clamp-2">
                        {dish.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              <button
                onClick={prevDish}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow hover:bg-white transition"
              >
                <svg
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  className="text-stone-700"
                >
                  <path d="M14 17l-5-5 5-5" />
                </svg>
              </button>

              <button
                onClick={nextDish}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow hover:bg-white transition"
              >
                <svg
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  className="text-stone-700"
                >
                  <path d="M8 17l5-5-5-5" />
                </svg>
              </button>

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                {specialDishes.map((dish, idx) => (
                  <button
                    key={dish._id || idx}
                    onClick={() => setCurrent(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === current ? "w-6 bg-red-600" : "w-2 bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-10 pb-10 sm:pb-14">
        <div className="mx-auto max-w-7xl rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-600">
                Delicial Features
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900">
                Add-ons that expand your ordering experience
              </h2>
            </div>
            <NavLink
              to="/menu"
              className="inline-flex items-center justify-center rounded-xl border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm font-semibold text-stone-800 hover:bg-stone-100 transition"
            >
              Explore Full Menu
            </NavLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {extensions.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="rounded-2xl border border-stone-200 bg-stone-50 p-5"
              >
                <motion.div
                  className="w-12 h-12 rounded-xl bg-white border border-stone-200 grid place-items-center"
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: idx * 0.15,
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-7 h-7 object-contain"
                    loading="lazy"
                  />
                </motion.div>
                <h3 className="mt-4 text-lg font-semibold text-stone-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                  {item.description}
                </p>
                <NavLink
                  to={item.link}
                  className="mt-4 inline-flex items-center justify-center rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition"
                >
                  {item.cta}
                </NavLink>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-10 pb-12 sm:pb-14">
        <div className="mx-auto max-w-7xl rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-stone-200 bg-stone-50 p-6 sm:p-8"
            >
              <motion.img
                src={extensionShowcase.illustration}
                alt={extensionShowcase.title}
                className="w-full max-w-[260px] mx-auto object-contain"
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.1 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-600">
                Feature Spotlight
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900">
                {extensionShowcase.title}
              </h2>
              <p className="mt-2 text-base sm:text-lg text-stone-700 font-medium">
                {extensionShowcase.subtitle}
              </p>
              <p className="mt-4 text-sm sm:text-base text-stone-600 leading-relaxed">
                {extensionShowcase.description}
              </p>

              <ul className="mt-5 space-y-2">
                {extensionShowcase.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-stone-700"
                  >
                    <span className="mt-1 h-2 w-2 rounded-full bg-red-600" />
                    <span className="text-sm sm:text-base">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <NavLink
                  to="/menu"
                  className="inline-flex items-center justify-center rounded-xl bg-red-600 px-5 py-3 text-white font-semibold hover:bg-red-700 transition"
                >
                  Explore Feature
                </NavLink>
                <NavLink
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-xl border border-stone-300 bg-white px-5 py-3 text-stone-700 font-semibold hover:bg-stone-100 transition"
                >
                  Request Demo
                </NavLink>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900 text-center mb-10">
            What Our Customers Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {testimonials.map((t, idx) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-stone-900">{t.name}</h4>
                    <p className="text-xs text-stone-500">Verified Customer</p>
                  </div>
                </div>
                <p className="text-stone-600 leading-relaxed">"{t.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-10 pb-14 sm:pb-16">
        <div className="mx-auto max-w-7xl rounded-3xl border border-stone-200 bg-red-600 p-6 sm:p-10 text-white shadow-lg">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold">
                Ready for your next meal?
              </h3>
              <p className="mt-2 text-white/90">
                Freshly prepared favorites are waiting. Order now in a few taps.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row md:justify-end gap-3">
              <NavLink
                to="/menu"
                className="inline-flex items-center justify-center rounded-xl bg-white text-red-700 px-5 py-3 font-semibold hover:bg-stone-100 transition"
              >
                Start Ordering
              </NavLink>
              <button className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-5 py-3 font-semibold hover:bg-white/10 transition">
                <motion.img
                  src="https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji/color/svg/23F0.svg"
                  alt="Open hours"
                  className="w-4 h-4"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                Open Daily 10 AM - 11 PM
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {showTopBtn && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 bg-red-600 text-white p-3 rounded-full shadow-lg hover:bg-red-700 transition z-50"
          aria-label="Scroll to top"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor">
            <path d="M18 15l-6-6-6 6" />
          </svg>
        </button>
      )}
    </div>
  );
}

export default Home;

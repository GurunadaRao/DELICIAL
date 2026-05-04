import { useState, useEffect, useMemo } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Utensils,
  Clock,
  Package,
  PartyPopper,
  Star,
  ArrowUp,
  TrendingUp,
  MapPin,
  CalendarCheck,
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import { productService } from "../services/productService";

// UI Components
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import IconButton from "../components/ui/IconButton";
import Chip from "../components/ui/Chip";

void motion;

const testimonials = [
  {
    name: "Priya Sharma",
    text: "Pre-ordering was so easy! The food was delicious and the table was ready when we arrived.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
  },
  {
    name: "Arjun Patel",
    text: "Loved the special dishes and the quick delivery. Will definitely order again!",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
    rating: 5,
  },
  {
    name: "Sneha Rao",
    text: "The takeaway service is super smooth. The staff is friendly and the ambiance is great!",
    image: "https://randomuser.me/api/portraits/women/47.jpg",
    rating: 4,
  },
];

const extensions = [
  {
    title: "Express Pickup",
    description:
      "Schedule your pickup window and collect your order without waiting in line.",
    icon: Package,
    cta: "Plan Pickup",
    link: "/menu",
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Table Reservation+",
    description:
      "Lock preferred seats, share guest notes, and receive priority-ready table alerts.",
    icon: CalendarCheck,
    cta: "Reserve Table",
    link: "/reservation",
    color: "bg-purple-100 text-purple-700",
  },
  {
    title: "Party Orders",
    description:
      "Build event-size meal packs with coordinated delivery for gatherings.",
    icon: PartyPopper,
    cta: "Start Party Order",
    link: "/payment",
    color: "bg-orange-100 text-orange-700",
  },
];

const extensionShowcase = {
  title: "Smart Dining",
  subtitle: "Personalized support from order to table",
  description:
    "Experience a seamless dining journey with our intelligent ordering system that adapts to your preferences and schedule.",
  illustration: "/Lunch time-amico.svg",
  points: [
    "Custom preference-based meal suggestions",
    "Priority table updates and booking reminders",
    "One-tap reorders for favorite dishes",
  ],
};

function Home() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [specialDishes, setSpecialDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const fetchFeaturedDishes = async () => {
      try {
        setLoading(true);
        const products = await productService.getFeaturedProducts(8);
        if (products.length > 0) {
          setSpecialDishes(products);
        }
      } catch (error) {
        console.error("Failed to load featured dishes:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeaturedDishes();
  }, []);

  useEffect(() => {
    if (specialDishes.length === 0) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % specialDishes.length);
    }, 5000);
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

  const categories = useMemo(() => {
    return [
      ...new Set(specialDishes.map((dish) => dish.category).filter(Boolean)),
    ].slice(0, 5);
  }, [specialDishes]);

  return (
    <div className="min-h-screen bg-surface selection:bg-primary-container selection:text-on-primary-container">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-28 pb-16 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="inline-flex items-center gap-2 rounded-sm bg-secondary-container px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-on-secondary-container">
              <Sparkles size={14} className="animate-pulse" />
              Elevated Dining Experience
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-on-surface leading-[1.1]">
              Redefining <br />
              <span className="text-primary italic">Modern Gastronomy</span>
            </h1>

            <p className="text-on-surface-variant text-lg sm:text-xl max-w-2xl leading-relaxed">
              Delicial merges chef-curated excellence with seamless digital
              service. Discover a world where every bite is a masterpiece and
              every order is effortless.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                size="large"
                onClick={() => navigate("/menu")}
                iconSuffix={ArrowRight}
                className="px-8"
              >
                Explore Menu
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => navigate("/reservation")}
                className="px-8"
              >
                Book a Table
              </Button>
            </div>

            <div className="flex flex-wrap gap-2 pt-4">
              {categories.map((cat) => (
                <Chip
                  key={cat}
                  label={cat}
                  variant="assist"
                  onClick={() => navigate(`/menu?category=${cat}`)}
                />
              ))}
            </div>

            <div className="flex items-center gap-6 pt-8 border-t border-outline-variant">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://randomuser.me/api/portraits/thumb/${i % 2 === 0 ? "men" : "women"}/${20 + i}.jpg`}
                    alt="User"
                    className="w-10 h-10 rounded-full border-2 border-surface"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-primary">
                  <Star size={16} fill="currentColor" />
                  <span className="font-bold">4.9/5</span>
                </div>
                <p className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">
                  From 2k+ reviews
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-square sm:aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl group">
              {loading ? (
                <div className="w-full h-full bg-surface-container-highest animate-pulse grid place-items-center">
                  <Utensils
                    size={48}
                    className="text-on-surface-variant opacity-20"
                  />
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0"
                  >
                    <img
                      src={specialDishes[current]?.image}
                      alt={specialDishes[current]?.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                      <div className="inline-block px-3 py-1 rounded-sm bg-primary/20 backdrop-blur-md border border-white/20 text-[10px] font-bold uppercase tracking-widest mb-3">
                        Featured Today
                      </div>
                      <h3 className="text-3xl font-black mb-2">
                        {specialDishes[current]?.name}
                      </h3>
                      <p className="text-white/80 text-sm line-clamp-2 max-w-sm mb-6">
                        {specialDishes[current]?.description}
                      </p>
                      <Button
                        variant="tonal"
                        size="small"
                        className="bg-white/10 hover:bg-white/20 border-white/20 text-white backdrop-blur-sm"
                        onClick={() =>
                          navigate(
                            `/product/${specialDishes[current]?.slug || specialDishes[current]?._id}`,
                          )
                        }
                      >
                        Order Now
                      </Button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              )}

              <div className="absolute top-1/2 -translate-y-1/2 left-4 z-10">
                <IconButton
                  icon={ChevronLeft}
                  variant="filled"
                  className="bg-black/20 hover:bg-black/40 text-white border-white/20"
                  onClick={prevDish}
                />
              </div>
              <div className="absolute top-1/2 -translate-y-1/2 right-4 z-10">
                <IconButton
                  icon={ChevronRight}
                  variant="filled"
                  className="bg-black/20 hover:bg-black/40 text-white border-white/20"
                  onClick={nextDish}
                />
              </div>

              <div className="absolute top-6 right-6 z-10">
                <div className="flex flex-col gap-2">
                  {specialDishes.slice(0, 4).map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrent(idx)}
                      className={`w-1 transition-all duration-300 ${idx === current ? "h-8 bg-primary" : "h-4 bg-white/40"}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 z-20 hidden items-center gap-4 rounded-2xl border border-outline-variant bg-surface p-4 shadow-xl sm:flex"
            >
              <div className="w-12 h-12 rounded-full bg-primary-container grid place-items-center text-on-primary-container">
                <TrendingUp size={24} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                  Hot Sale
                </p>
                <p className="text-sm font-black text-on-surface">
                  +120 Sold Today
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 bg-surface-container">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <div className="max-w-2xl">
              <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-4">
                Our Services
              </h2>
              <h3 className="text-4xl sm:text-5xl font-black text-on-surface leading-tight">
                Designed for the <br />{" "}
                <span className="italic text-primary">Modern Lifestyle</span>
              </h3>
            </div>
            <Button variant="outlined" onClick={() => navigate("/menu")}>
              View All Options
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {extensions.map((item) => (
              <Card
                key={item.title}
                variant="elevated"
                className="p-8 group hover:scale-[1.02] transition-all duration-300"
              >
                <div
                  className={`w-14 h-14 rounded-2xl ${item.color} grid place-items-center mb-6 shadow-sm`}
                >
                  <item.icon size={28} />
                </div>
                <h4 className="text-2xl font-black text-on-surface mb-3">
                  {item.title}
                </h4>
                <p className="text-on-surface-variant leading-relaxed mb-8">
                  {item.description}
                </p>
                <Button
                  variant="tonal"
                  className="w-full group-hover:bg-primary group-hover:text-white transition-colors"
                  onClick={() => navigate(item.link)}
                >
                  {item.cta}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Showcase */}
      <section className="py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <Card
            variant="outlined"
            className="overflow-hidden border-outline-variant bg-surface-container-low"
          >
            <div className="grid lg:grid-cols-2 items-center">
              <div className="p-8 sm:p-16 space-y-8">
                <div>
                  <div className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-4">
                    <TrendingUp size={16} /> Exclusive Launch
                  </div>
                  <h2 className="text-4xl sm:text-5xl font-black text-on-surface mb-4">
                    {extensionShowcase.title}
                  </h2>
                  <p className="text-xl text-on-surface-variant font-medium italic">
                    {extensionShowcase.subtitle}
                  </p>
                </div>

                <p className="text-on-surface-variant text-lg leading-relaxed">
                  {extensionShowcase.description}
                </p>

                <div className="space-y-4">
                  {extensionShowcase.points.map((point, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-4 text-on-surface"
                    >
                      <div className="w-6 h-6 rounded-full bg-primary-container grid place-items-center text-on-primary-container">
                        <ArrowRight size={14} />
                      </div>
                      <span className="font-semibold">{point}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 pt-6">
                  <Button size="large" onClick={() => navigate("/menu")}>
                    Try It Now
                  </Button>
                  <Button
                    variant="text"
                    iconSuffix={ArrowRight}
                    onClick={() => navigate("/contact")}
                  >
                    Learn More
                  </Button>
                </div>
              </div>

              <div className="bg-primary/5 p-12 h-full flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
                <motion.img
                  src={extensionShowcase.illustration}
                  alt="Illustration"
                  className="relative z-10 max-w-sm w-full drop-shadow-2xl"
                  animate={{ y: [0, -20, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 sm:px-6 bg-surface-container-low">
        <div className="mx-auto max-w-7xl">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-primary">
              Voices of Delight
            </h2>
            <h3 className="text-4xl sm:text-5xl font-black text-on-surface">
              Trusted by Foodies
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <Card key={t.name} variant="outlined" className="p-8 bg-surface">
                <div className="flex gap-1 mb-6 text-primary">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-on-surface italic text-lg leading-relaxed mb-8">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-4 pt-6 border-t border-outline-variant">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/10"
                  />
                  <div>
                    <h4 className="font-bold text-on-surface">{t.name}</h4>
                    <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                      Verified Diner
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="relative rounded-[48px] bg-primary overflow-hidden shadow-2xl">
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center p-8 sm:p-16 lg:p-20">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-white/10 border border-white/20 text-white text-[10px] font-bold uppercase tracking-[0.2em]">
                  <Clock size={14} /> Open Now
                </div>
                <h2 className="text-4xl sm:text-6xl font-black text-white leading-tight">
                  Ready for a <br />{" "}
                  <span className="text-secondary-container italic">
                    Taste Adventure?
                  </span>
                </h2>
                <p className="text-white/80 text-lg max-w-md">
                  Join thousands of satisfied diners. Your favorite flavors are
                  just a few taps away.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row md:justify-end gap-4">
                <Button
                  size="large"
                  className="bg-white text-primary hover:bg-surface-container-highest px-10 h-16 text-lg"
                  onClick={() => navigate("/menu")}
                >
                  Order Now
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  className="border-white/40 text-white hover:bg-white/10 px-10 h-16 text-lg"
                  onClick={() => navigate("/reservation")}
                >
                  Book Table
                </Button>
              </div>
            </div>

            {/* Decorative background circles */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary-container/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
          </div>

          <div className="mt-12 flex flex-wrap justify-center items-center gap-x-12 gap-y-6 opacity-40 grayscale">
            <div className="flex items-center gap-3 font-black tracking-tighter text-2xl">
              <img
                src="/logo.png"
                alt="Delicial"
                className="h-10 w-10 rounded-full object-cover shadow-sm"
              />
              DELICIAL
            </div>
            <div className="flex items-center gap-2 font-black tracking-tighter text-2xl">
              <MapPin /> LOCAL FOOD
            </div>
            <div className="flex items-center gap-2 font-black tracking-tighter text-2xl">
              <TrendingUp /> TOP RATED
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {showTopBtn && (
        <div className="fixed bottom-8 right-8 z-50">
          <IconButton
            icon={ArrowUp}
            variant="filled"
            size="large"
            className="shadow-2xl hover:-translate-y-1 transition-transform"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          />
        </div>
      )}
    </div>
  );
}

export default Home;

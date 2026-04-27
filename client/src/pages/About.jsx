import {
  ChefHat,
  Sparkles,
  ShieldCheck,
  History,
  Heart,
  Target,
} from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import Card from "../components/ui/Card";

void motion;

const values = [
  {
    title: "Fresh Craft",
    desc: "Every dish is prepared in small batches with premium ingredients sourced daily.",
    icon: ChefHat,
    color: "bg-primary/10 text-primary",
  },
  {
    title: "Consistent Quality",
    desc: "From prep to plating, we follow strict quality standards to ensure excellence.",
    icon: ShieldCheck,
    color: "bg-secondary-container text-on-secondary-container",
  },
  {
    title: "Modern Experience",
    desc: "A clean, warm, and elevated dining journey designed for every guest.",
    icon: Sparkles,
    color: "bg-tertiary-container text-on-tertiary-container",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-surface-container">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 pt-32 pb-12">
        {/* Hero Section */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-bold tracking-widest uppercase">
              <History size={16} />
              Our Story
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-on-surface tracking-tighter">
              Crafting Culinary <span className="text-primary">Legacies</span>
            </h1>
            <p className="text-on-surface-variant text-xl leading-relaxed">
              Delicial blends classic recipes with modern presentation. Our
              kitchen is built around flavor depth, ingredient integrity, and
              hospitality that feels effortless.
            </p>
          </motion.div>
        </section>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <Card
            variant="filled"
            className="p-10 !rounded-[40px] bg-secondary-container text-on-secondary-container relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Target size={120} />
            </div>
            <div className="relative z-10 space-y-4">
              <h2 className="text-3xl font-black tracking-tight">
                Our Mission
              </h2>
              <p className="text-lg opacity-80 leading-relaxed">
                To redefine the dining experience by combining traditional
                culinary wisdom with contemporary innovation, making every meal
                a celebration of flavor and art.
              </p>
            </div>
          </Card>
          <Card
            variant="tonal"
            className="p-10 !rounded-[40px] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Heart size={120} />
            </div>
            <div className="relative z-10 space-y-4">
              <h2 className="text-3xl font-black text-on-surface tracking-tight">
                Our Vision
              </h2>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                To become the global standard for casual-luxe dining, where
                every guest leaves with a story told through the language of
                exceptional food.
              </p>
            </div>
          </Card>
        </div>

        {/* Core Values */}
        <section className="space-y-8">
          <div className="flex items-center gap-4">
            <h2 className="text-3xl font-black text-on-surface">Core Values</h2>
            <div className="h-px flex-1 bg-outline-variant" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card
                  variant="outlined"
                  className="p-8 !rounded-[32px] h-full space-y-4 hover:bg-surface-container-low transition-colors"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center ${value.color}`}
                  >
                    <value.icon size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-on-surface">
                    {value.title}
                  </h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    {value.desc}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Stats / Impact Section */}
        <section className="mt-16 bg-on-surface text-surface rounded-[40px] p-12 overflow-hidden relative">
          <div className="absolute inset-0 bg-primary/10" />
          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Happy Guests", value: "50K+" },
              { label: "Curated Dishes", value: "120+" },
              { label: "Expert Chefs", value: "15+" },
              { label: "Cities", value: "5" },
            ].map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <p className="text-4xl md:text-5xl font-black text-primary tracking-tighter">
                  {stat.value}
                </p>
                <p className="text-surface-variant/70 text-xs font-bold uppercase tracking-widest">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

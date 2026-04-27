import { Award, Flame, Star, Utensils, Users, ChefHat } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import Card from "../components/ui/Card";
import Chip from "../components/ui/Chip";

void motion;

const chefCards = [
  {
    name: "Chef Aarav",
    specialty: "North Indian Classics",
    experience: "12+ Years",
    recipes: "40+ Signature",
    blurb:
      "Known for slow-cooked gravies and balanced spice layering that keeps dishes bold but clean.",
    icon: Flame,
    featured: true,
  },
  {
    name: "Chef Meera",
    specialty: "Contemporary Plating",
    blurb:
      "Transforms familiar favorites into modern presentations without losing authentic taste.",
    icon: Utensils,
  },
  {
    name: "Chef Riya",
    specialty: "Dessert Program",
    blurb:
      "Builds seasonal desserts with fresh textures and finishes that complement the main menu.",
    icon: Award,
  },
];

export default function Chefs() {
  return (
    <div className="min-h-screen bg-surface-container">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 pt-32 pb-12">
        {/* Header Section */}
        <section className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-primary font-bold text-sm tracking-widest uppercase">
                <ChefHat size={18} />
                Culinary Team
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-on-surface tracking-tight">
                The Hands Behind <span className="text-primary">The Taste</span>
              </h1>
              <p className="text-on-surface-variant max-w-2xl text-lg">
                Meet the culinary minds shaping every Delicial plate with
                precision, creativity, and consistency.
              </p>
            </div>
            <Chip
              label="Chef Collective"
              icon={Star}
              variant="filter"
              className="bg-secondary-container text-on-secondary-container"
            />
          </div>
        </section>

        {/* Featured Chef Section */}
        <div className="grid lg:grid-cols-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-8"
          >
            <Card
              variant="filled"
              className="relative overflow-hidden bg-on-surface text-surface h-full p-8 md:p-12 !rounded-[40px]"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -mr-32 -mt-32" />
              <div className="relative z-10 space-y-6">
                <div className="space-y-1">
                  <p className="text-primary font-bold text-xs uppercase tracking-[0.2em]">
                    Lead Executive Chef
                  </p>
                  <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
                    Chef Aarav
                  </h2>
                  <p className="text-primary-container font-medium text-xl">
                    {chefCards[0].specialty}
                  </p>
                </div>

                <p className="text-surface-variant/80 text-lg leading-relaxed max-w-2xl">
                  {chefCards[0].blurb}
                </p>

                <div className="grid grid-cols-2 gap-4 max-w-md pt-4">
                  <div className="bg-surface/10 backdrop-blur-md rounded-3xl p-6 border border-surface/10">
                    <p className="text-3xl font-black text-primary">12+</p>
                    <p className="text-xs uppercase tracking-wider text-surface-variant font-bold">
                      Years Experience
                    </p>
                  </div>
                  <div className="bg-surface/10 backdrop-blur-md rounded-3xl p-6 border border-surface/10">
                    <p className="text-3xl font-black text-primary">40+</p>
                    <p className="text-xs uppercase tracking-wider text-surface-variant font-bold">
                      Signature Dishes
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-4"
          >
            <Card
              variant="tonal"
              className="h-full p-8 !rounded-[40px] flex flex-col"
            >
              <h3 className="text-2xl font-black text-on-surface mb-4">
                Our Philosophy
              </h3>
              <p className="text-on-surface-variant leading-relaxed mb-8">
                We treat every station like a craft bench: taste repeatedly,
                plate intentionally, and never compromise ingredient integrity.
              </p>

              <div className="space-y-3 mt-auto">
                {[
                  { text: "Technique before speed", icon: Flame },
                  { text: "Seasonal menu evolution", icon: Utensils },
                  { text: "Daily quality tasting", icon: Award },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-4 bg-surface rounded-2xl border border-outline-variant"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <item.icon size={20} />
                    </div>
                    <span className="font-bold text-sm text-on-surface">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Other Specialists */}
        <section className="mt-12">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-3xl font-black text-on-surface">
              Meet the Specialists
            </h2>
            <div className="h-px flex-1 bg-outline-variant" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {chefCards.slice(1).map((chef, idx) => (
              <motion.div
                key={chef.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card
                  variant="outlined"
                  className="p-8 hover:bg-surface-container-low transition-colors !rounded-[32px] group"
                >
                  <div className="flex items-start justify-between">
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-2xl bg-secondary-container text-on-secondary-container flex items-center justify-center group-hover:scale-110 transition-transform">
                        <chef.icon size={24} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-on-surface">
                          {chef.name}
                        </h3>
                        <p className="text-primary font-bold">
                          {chef.specialty}
                        </p>
                      </div>
                      <p className="text-on-surface-variant">{chef.blurb}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

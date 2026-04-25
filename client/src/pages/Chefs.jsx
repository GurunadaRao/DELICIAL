import { Award, Flame, Star, UtensilsCrossed } from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

export default function Chefs() {
  const chefCards = [
    {
      name: "Chef Aarav",
      specialty: "North Indian Classics",
      blurb:
        "Known for slow-cooked gravies and balanced spice layering that keeps dishes bold but clean.",
      icon: Flame,
    },
    {
      name: "Chef Meera",
      specialty: "Contemporary Plating",
      blurb:
        "Transforms familiar favorites into modern presentations without losing authentic taste.",
      icon: UtensilsCrossed,
    },
    {
      name: "Chef Riya",
      specialty: "Dessert Program",
      blurb:
        "Builds seasonal desserts with fresh textures and finishes that complement the main menu.",
      icon: Award,
    },
  ];

  return (
    <div className="app-page-bg">
      <Navbar />
      <main className="app-page-main">
        <section className="rounded-3xl border border-black/10 bg-white p-5 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="app-kicker">About Us</p>
              <h1 className="app-title sm:text-5xl">Chefs</h1>
              <p className="app-subtitle mt-2 max-w-3xl">
                Meet the culinary minds shaping every Delicial plate with
                precision, creativity, and consistency.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700">
              <Star size={16} />
              Chef Collective
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-3">
          <article className="relative overflow-hidden rounded-3xl border border-black/10 bg-stone-900 p-6 text-white shadow-lg lg:col-span-2">
            <div className="absolute -right-14 -top-16 h-40 w-40 rounded-full bg-red-400/30 blur-2xl" />
            <p className="relative text-xs font-semibold uppercase tracking-[0.2em] text-red-200">
              Featured Chef
            </p>
            <h2 className="relative mt-2 text-3xl font-black sm:text-4xl">
              {chefCards[0].name}
            </h2>
            <p className="relative mt-1 text-sm font-semibold text-red-200">
              {chefCards[0].specialty}
            </p>
            <p className="relative mt-4 max-w-2xl text-sm text-stone-200 sm:text-base">
              {chefCards[0].blurb}
            </p>
            <div className="relative mt-6 grid max-w-md grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/20 bg-white/10 p-3 text-center">
                <p className="text-xl font-black">12+</p>
                <p className="text-xs uppercase tracking-wide text-stone-200">
                  Years Experience
                </p>
              </div>
              <div className="rounded-xl border border-white/20 bg-white/10 p-3 text-center">
                <p className="text-xl font-black">40+</p>
                <p className="text-xs uppercase tracking-wide text-stone-200">
                  Signature Recipes
                </p>
              </div>
            </div>
          </article>

          <article className="rounded-3xl border border-black/10 bg-red-50 p-5 shadow-sm">
            <h3 className="text-lg font-black text-stone-900">
              Chef Philosophy
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-700">
              We treat every station like a craft bench: taste repeatedly, plate
              intentionally, and never compromise ingredient integrity.
            </p>
            <div className="mt-4 space-y-2">
              <p className="rounded-lg bg-white px-3 py-2 text-sm font-medium text-stone-700">
                Technique before speed
              </p>
              <p className="rounded-lg bg-white px-3 py-2 text-sm font-medium text-stone-700">
                Seasonal menu evolution
              </p>
              <p className="rounded-lg bg-white px-3 py-2 text-sm font-medium text-stone-700">
                Daily quality tasting
              </p>
            </div>
          </article>
        </section>

        <section className="mt-4 grid gap-4 md:grid-cols-2">
          {chefCards.slice(1).map((chef) => {
            const Icon = chef.icon;
            return (
              <article
                key={chef.name}
                className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm"
              >
                <div className="inline-flex items-center gap-2 rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-stone-700">
                  <Icon size={14} />
                  Specialist
                </div>
                <h3 className="mt-3 text-xl font-black text-stone-900">
                  {chef.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-red-700">
                  {chef.specialty}
                </p>
                <p className="mt-2 text-sm text-stone-600">{chef.blurb}</p>
              </article>
            );
          })}
        </section>
      </main>
      <Footer />
    </div>
  );
}

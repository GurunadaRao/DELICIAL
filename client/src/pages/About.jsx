import { ChefHat, Sparkles, ShieldCheck } from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

export default function About() {
  const values = [
    {
      title: "Fresh Craft",
      desc: "Every dish is prepared in small batches with premium ingredients.",
      icon: ChefHat,
    },
    {
      title: "Consistent Quality",
      desc: "From prep to plating, we follow strict quality standards.",
      icon: ShieldCheck,
    },
    {
      title: "Modern Experience",
      desc: "A clean, warm, and elevated dining journey for every guest.",
      icon: Sparkles,
    },
  ];

  return (
    <div className="app-page-bg">
      <Navbar />
      <main className="app-page-main">
        <section className="app-surface-card p-6 sm:p-10">
          <p className="app-kicker">Who We Are</p>
          <h1 className="app-title sm:text-5xl">About Us</h1>
          <p className="app-subtitle max-w-3xl">
            Delicial blends classic recipes with modern presentation. Our
            kitchen is built around flavor depth, ingredient integrity, and
            hospitality that feels effortless.
          </p>
        </section>

        <section className="mt-6 grid md:grid-cols-3 gap-4">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <article
                key={value.title}
                className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm"
              >
                <div className="inline-flex rounded-lg bg-red-50 p-2 text-red-600">
                  <Icon size={18} />
                </div>
                <h3 className="mt-3 font-bold text-stone-900">{value.title}</h3>
                <p className="mt-2 text-sm text-stone-600">{value.desc}</p>
              </article>
            );
          })}
        </section>
      </main>
      <Footer />
    </div>
  );
}

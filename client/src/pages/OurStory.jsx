import { Clock3, HeartHandshake, Leaf, Quote, Sparkles } from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

export default function OurStory() {
  const milestones = [
    {
      year: "2018",
      title: "The First Kitchen",
      detail:
        "Delicial started as a compact kitchen focused on deeply flavorful comfort food.",
      icon: Clock3,
    },
    {
      year: "2021",
      title: "Community Favorite",
      detail:
        "Word of mouth brought steady growth, and our menu expanded around guest feedback.",
      icon: HeartHandshake,
    },
    {
      year: "Today",
      title: "Flavor With Purpose",
      detail:
        "We continue to blend authentic recipes, careful sourcing, and warm hospitality.",
      icon: Leaf,
    },
  ];

  return (
    <div className="app-page-bg">
      <Navbar />
      <main className="app-page-main">
        <section className="grid gap-5 lg:grid-cols-[1.35fr,1fr]">
          <article className="app-surface-card p-6 sm:p-10">
            <p className="app-kicker">About Us</p>
            <h1 className="app-title sm:text-5xl">Our Story</h1>
            <p className="app-subtitle max-w-2xl">
              Delicial was built on one simple idea: people remember meals that
              feel personal. From our earliest menu drafts to today&apos;s
              signature plates, we have stayed committed to genuine flavor and
              thoughtful service.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                <p className="text-2xl font-black text-red-700">8+</p>
                <p className="text-xs font-semibold uppercase tracking-wide text-red-700/80">
                  Years of Craft
                </p>
              </div>
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 text-center">
                <p className="text-2xl font-black text-stone-800">50k+</p>
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-600">
                  Happy Guests
                </p>
              </div>
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 text-center">
                <p className="text-2xl font-black text-stone-800">120+</p>
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-600">
                  Signature Plates
                </p>
              </div>
            </div>
          </article>

          <article className="relative overflow-hidden rounded-3xl border border-black/10 bg-red-700 p-6 text-white shadow-lg sm:p-8">
            <div className="absolute -right-8 -top-10 h-28 w-28 rounded-full bg-white/20 blur-xl" />
            <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-black/20 blur-2xl" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
                <Sparkles size={14} />
                Founder Note
              </div>
              <Quote size={28} className="mt-5 opacity-80" />
              <p className="mt-3 text-sm leading-relaxed text-white/95 sm:text-base">
                "Every plate should feel like it was made for one person, not a
                crowd. That is the standard we built Delicial on."
              </p>
              <p className="mt-5 text-sm font-bold">- Delicial Kitchen Team</p>
            </div>
          </article>
        </section>

        <section className="mt-8 rounded-3xl border border-black/10 bg-white p-5 shadow-sm sm:p-8">
          <h2 className="text-2xl font-black text-stone-900">
            Journey Timeline
          </h2>
          <div className="mt-6 space-y-4">
            {milestones.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="grid gap-3 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:grid-cols-[auto,1fr] sm:items-start"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-red-600 shadow-sm">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-red-700">
                      {item.year}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-stone-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-stone-600">{item.detail}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

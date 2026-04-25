import {
  BadgeCheck,
  ClipboardCheck,
  ShieldCheck,
  Thermometer,
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

export default function KitchenStandards() {
  const standards = [
    {
      title: "Ingredient Screening",
      description:
        "Daily intake checks for freshness, source traceability, and storage quality before prep.",
      icon: BadgeCheck,
    },
    {
      title: "Temperature Control",
      description:
        "Cold chain and hot holding points are monitored to maintain safety and taste integrity.",
      icon: Thermometer,
    },
    {
      title: "Process Hygiene",
      description:
        "Workstation sanitization and tool rotation are enforced throughout service windows.",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="app-page-bg">
      <Navbar />
      <main className="app-page-main">
        <section className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="app-kicker">About Us</p>
              <h1 className="app-title sm:text-5xl">Kitchen Standards</h1>
              <p className="app-subtitle mt-2 max-w-3xl">
                We run our kitchen like an operations system: clear protocols,
                measurable checks, and disciplined execution from prep to plate.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-sm font-semibold text-stone-700">
              <ClipboardCheck size={16} />
              Daily QA Checklist
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-[1.4fr,1fr]">
          <article className="rounded-3xl border border-black/10 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-xl font-black text-stone-900">Process Flow</h2>
            <div className="mt-5 space-y-3">
              {standards.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="grid gap-3 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:grid-cols-[auto,1fr,auto] sm:items-center"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-red-600 shadow-sm">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="font-bold text-stone-900">{item.title}</h3>
                      <p className="mt-1 text-sm text-stone-600">
                        {item.description}
                      </p>
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-red-700">
                      Step {idx + 1}
                    </p>
                  </div>
                );
              })}
            </div>
          </article>

          <article className="overflow-hidden rounded-3xl border border-black/10 bg-stone-900 p-6 text-white shadow-lg">
            <h3 className="text-lg font-black">Compliance Snapshot</h3>
            <div className="mt-4 space-y-3 text-sm">
              <div className="rounded-xl border border-white/15 bg-white/10 p-3">
                <p className="font-semibold text-red-200">Sanitization Audit</p>
                <p className="mt-1 text-2xl font-black">99.2%</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 p-3">
                <p className="font-semibold text-red-200">
                  Cold Chain Accuracy
                </p>
                <p className="mt-1 text-2xl font-black">98.7%</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 p-3">
                <p className="font-semibold text-red-200">Batch Taste Pass</p>
                <p className="mt-1 text-2xl font-black">100%</p>
              </div>
            </div>
          </article>
        </section>
      </main>
      <Footer />
    </div>
  );
}

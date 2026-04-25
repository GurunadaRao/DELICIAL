import { Clock3, Headset, PhoneCall, PhoneForwarded } from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

export default function PhoneSupport() {
  const lines = [
    {
      title: "Order Support",
      value: "+1 (234) 567-890",
      note: "For active orders, delivery updates, and payment issues.",
    },
    {
      title: "Reservation Desk",
      value: "+1 (234) 567-891",
      note: "For table bookings, private dining, and group requests.",
    },
  ];

  const hours = [
    { label: "Mon - Thu", value: "10:00 AM - 10:00 PM" },
    { label: "Fri - Sat", value: "10:00 AM - 11:30 PM" },
    { label: "Sunday", value: "11:00 AM - 9:30 PM" },
  ];

  return (
    <div className="app-page-bg">
      <Navbar />
      <main className="app-page-main">
        <section className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid items-center gap-5 lg:grid-cols-[1.25fr,1fr]">
            <div>
              <p className="app-kicker">Contact Us</p>
              <h1 className="app-title sm:text-5xl">Phone</h1>
              <p className="app-subtitle mt-2 max-w-2xl">
                Speak directly with our team for urgent order questions,
                reservation adjustments, or quick assistance.
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700">
                <Headset size={16} /> Live call support available
              </div>
            </div>

            <article className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-stone-700">
                Call Tips
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-stone-700">
                <li className="rounded-lg bg-white p-2">
                  Keep order ID ready.
                </li>
                <li className="rounded-lg bg-white p-2">
                  Mention exact issue in 1-2 lines.
                </li>
                <li className="rounded-lg bg-white p-2">
                  Share preferred callback number.
                </li>
              </ul>
            </article>
          </div>
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-2">
          {lines.map((line) => (
            <article
              key={line.title}
              className="rounded-3xl border border-black/10 bg-white p-5 shadow-sm"
            >
              <div className="inline-flex rounded-lg bg-red-50 p-2 text-red-600">
                <PhoneCall size={18} />
              </div>
              <h3 className="mt-3 text-lg font-black text-stone-900">
                {line.title}
              </h3>
              <p className="mt-1 text-xl font-bold text-red-700">
                {line.value}
              </p>
              <p className="mt-2 text-sm text-stone-600">{line.note}</p>
            </article>
          ))}
        </section>

        <section className="mt-4 rounded-3xl border border-black/10 bg-stone-900 p-5 text-white shadow-lg sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl font-black">Operating Hours</h3>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
              <Clock3 size={14} /> Local Time
            </span>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {hours.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/15 bg-white/10 p-3"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-red-200">
                  {item.label}
                </p>
                <p className="mt-1 text-sm font-bold">{item.value}</p>
              </div>
            ))}
          </div>

          <p className="mt-4 inline-flex items-center gap-2 text-sm text-stone-200">
            <PhoneForwarded size={15} />
            If lines are busy, we queue callbacks in order of priority.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}

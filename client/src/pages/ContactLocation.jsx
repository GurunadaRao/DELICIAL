import { Bus, Car, LocateFixed, MapPin, Navigation } from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

export default function ContactLocation() {
  const routes = [
    {
      mode: "By Metro",
      detail: "Get down at City Center Station, 6-minute walk from Exit B.",
      icon: Navigation,
    },
    {
      mode: "By Car",
      detail: "Use Basement Parking Gate 2. Complimentary 2-hour validation.",
      icon: Car,
    },
    {
      mode: "By Bus",
      detail: "Routes 8, 22, and 41 stop at Food Street Junction.",
      icon: Bus,
    },
  ];

  return (
    <div className="app-page-bg">
      <Navbar />
      <main className="app-page-main">
        <section className="grid gap-4 lg:grid-cols-[1.1fr,1fr]">
          <article className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm sm:p-8">
            <p className="app-kicker">Contact Us</p>
            <h1 className="app-title sm:text-5xl">Location</h1>
            <p className="app-subtitle mt-2 max-w-2xl">
              Visit Delicial at the heart of the city. Easy access, convenient
              parking, and nearby transit make your visit smooth.
            </p>

            <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-red-700">
                Main Address
              </p>
              <p className="mt-1 text-base font-bold text-stone-900">
                Delicial, Downtown Food Street, City Center
              </p>
              <p className="mt-1 text-sm text-stone-600">
                Open daily from 10:00 AM
              </p>
            </div>
          </article>

          <article className="relative overflow-hidden rounded-3xl border border-black/10 bg-stone-900 p-6 text-white shadow-lg sm:p-8">
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-red-500/25 blur-xl" />
            <div className="absolute -left-8 -bottom-8 h-24 w-24 rounded-full bg-orange-500/25 blur-xl" />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-200">
                Navigation
              </p>
              <h2 className="mt-2 text-2xl font-black">Find Us Quickly</h2>
              <p className="mt-2 text-sm text-stone-200">
                Landmark: opposite City Mall, next to Central Fountain Plaza.
              </p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-stone-900 hover:bg-stone-100"
              >
                <LocateFixed size={15} /> Open in Maps
              </a>
            </div>
          </article>
        </section>

        <section className="mt-6 rounded-3xl border border-black/10 bg-white p-5 shadow-sm sm:p-7">
          <h3 className="text-xl font-black text-stone-900">Travel Options</h3>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {routes.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.mode}
                  className="rounded-2xl border border-stone-200 bg-stone-50 p-4"
                >
                  <div className="inline-flex rounded-lg bg-white p-2 text-red-600 shadow-sm">
                    <Icon size={17} />
                  </div>
                  <h4 className="mt-3 font-bold text-stone-900">{item.mode}</h4>
                  <p className="mt-1 text-sm text-stone-600">{item.detail}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-4 rounded-3xl border border-black/10 bg-red-50 p-5 shadow-sm sm:p-6">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-red-700">
            <MapPin size={16} /> Visit Window
          </p>
          <p className="mt-2 text-sm text-stone-700">
            Best time to visit for quieter seating: weekdays 3:00 PM to 6:00 PM.
            For weekends, reservations are strongly recommended.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}

import { CheckCircle2, Home, MapPin, Navigation, Pin } from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

export default function CheckoutAddress() {
  const checks = [
    "Phone number reachable during delivery",
    "Street + landmark clearly mentioned",
    "Pincode and city are accurate",
    "Floor/apartment details included",
  ];

  return (
    <div className="app-page-bg">
      <Navbar />
      <main className="app-page-main">
        <section className="grid gap-4 lg:grid-cols-[1.2fr,1fr]">
          <article className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm sm:p-8">
            <p className="app-kicker">Checkout</p>
            <h1 className="app-title sm:text-5xl">Address</h1>
            <p className="app-subtitle mt-2 max-w-2xl">
              Accurate delivery details reduce delays and help riders reach you
              faster on the first attempt.
            </p>

            <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-red-700">
                <MapPin size={15} /> Address Quality Checklist
              </p>
              <div className="mt-3 space-y-2">
                {checks.map((item) => (
                  <p
                    key={item}
                    className="inline-flex w-full items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm text-stone-700"
                  >
                    <CheckCircle2 size={14} className="text-green-600" />
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </article>

          <article className="rounded-3xl border border-black/10 bg-stone-900 p-6 text-white shadow-lg sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-200">
              Delivery Zone
            </p>
            <h2 className="mt-2 text-2xl font-black">Coverage Ready</h2>
            <p className="mt-3 text-sm text-stone-200">
              We prioritize addresses with complete landmark and route clarity
              to keep delivery ETA reliable.
            </p>

            <div className="mt-5 space-y-2 text-sm">
              <p className="rounded-lg border border-white/20 bg-white/10 px-3 py-2">
                <span className="font-semibold text-red-200">Primary:</span>{" "}
                Downtown, Midtown, Central District
              </p>
              <p className="rounded-lg border border-white/20 bg-white/10 px-3 py-2">
                <span className="font-semibold text-red-200">Extended:</span>{" "}
                Suburbs via scheduled slots
              </p>
            </div>
          </article>
        </section>

        <section className="mt-5 rounded-3xl border border-black/10 bg-white p-5 shadow-sm sm:p-7">
          <h3 className="text-xl font-black text-stone-900">
            Address Format Guide
          </h3>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-stone-800">
                <Home size={15} /> Street Details
              </p>
              <p className="mt-2 text-sm text-stone-600">
                Flat/House number, building, and street name.
              </p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-stone-800">
                <Pin size={15} /> Pincode Accuracy
              </p>
              <p className="mt-2 text-sm text-stone-600">
                Match pincode with city to avoid rerouting delays.
              </p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-stone-800">
                <Navigation size={15} /> Landmark Cue
              </p>
              <p className="mt-2 text-sm text-stone-600">
                Add nearby landmark visible from main road.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

import { ArrowRight, ReceiptText, ShoppingBag, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

export default function CheckoutOrderSummary() {
  const summaryBlocks = [
    {
      title: "Cart Review",
      desc: "Verify quantity, add-ons, and item notes before final confirmation.",
      icon: ShoppingBag,
    },
    {
      title: "Taxes & Fees",
      desc: "See clear cost breakdown with no hidden last-step charges.",
      icon: ReceiptText,
    },
    {
      title: "Delivery ETA",
      desc: "Get a realistic prep and dispatch estimate before payment.",
      icon: Truck,
    },
  ];

  return (
    <div className="app-page-bg">
      <Navbar />
      <main className="app-page-main">
        <section className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm sm:p-9">
          <p className="app-kicker">Checkout</p>
          <h1 className="app-title sm:text-5xl">Order Summary</h1>
          <p className="app-subtitle mt-2 max-w-3xl">
            Review everything before placing your order so your checkout stays
            fast, accurate, and transparent.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {summaryBlocks.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-stone-200 bg-stone-50 p-4"
                >
                  <div className="inline-flex rounded-lg bg-white p-2 text-red-600 shadow-sm">
                    <Icon size={17} />
                  </div>
                  <h3 className="mt-3 font-bold text-stone-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-stone-600">{item.desc}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-5 grid gap-4 lg:grid-cols-[1.4fr,1fr]">
          <article className="rounded-3xl border border-black/10 bg-stone-900 p-6 text-white shadow-lg">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-200">
              Smart Checkout Flow
            </p>
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">
              Final Check Before Payment
            </h2>
            <p className="mt-3 text-sm text-stone-200 sm:text-base">
              Use this step to confirm cart totals, delivery preferences, and
              item notes to avoid last-minute changes after placing the order.
            </p>
            <Link
              to="/Payment"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-stone-900 hover:bg-stone-100"
            >
              Open Checkout <ArrowRight size={15} />
            </Link>
          </article>

          <article className="rounded-3xl border border-black/10 bg-red-50 p-5 shadow-sm">
            <h3 className="text-lg font-black text-stone-900">Quick Tip</h3>
            <p className="mt-2 text-sm text-stone-700">
              Double-check special instructions per item. It helps the kitchen
              deliver exactly what you want.
            </p>
            <div className="mt-4 rounded-xl border border-red-200 bg-white p-3 text-sm text-stone-700">
              Last edit window: before tapping "Place Order".
            </div>
          </article>
        </section>
      </main>
      <Footer />
    </div>
  );
}

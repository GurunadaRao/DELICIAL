import { BadgeCheck, CreditCard, ShieldCheck, WalletCards } from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

export default function CheckoutPaymentMethod() {
  const methods = [
    {
      title: "UPI / Wallet",
      detail: "Fast confirmation with instant payment success updates.",
      icon: WalletCards,
    },
    {
      title: "Credit / Debit Card",
      detail: "Encrypted card processing through trusted payment rails.",
      icon: CreditCard,
    },
    {
      title: "Cash on Delivery",
      detail: "Pay at doorstep for eligible delivery zones.",
      icon: BadgeCheck,
    },
  ];

  return (
    <div className="app-page-bg">
      <Navbar />
      <main className="app-page-main">
        <section className="rounded-3xl border border-black/10 bg-stone-900 p-6 text-white shadow-lg sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-200">
            Checkout
          </p>
          <h1 className="mt-2 text-4xl font-black sm:text-5xl">
            Payment Method
          </h1>
          <p className="mt-3 max-w-3xl text-sm text-stone-200 sm:text-base">
            Choose the option that works best for you. Every transaction is
            processed through secure, monitored gateways.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
            <ShieldCheck size={16} /> PCI-aligned secure handling
          </div>
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-3">
          {methods.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="rounded-3xl border border-black/10 bg-white p-5 shadow-sm"
              >
                <div className="inline-flex rounded-lg bg-red-50 p-2 text-red-600">
                  <Icon size={18} />
                </div>
                <h3 className="mt-3 text-lg font-black text-stone-900">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-stone-600">{item.detail}</p>
              </article>
            );
          })}
        </section>

        <section className="mt-4 rounded-3xl border border-black/10 bg-white p-5 shadow-sm sm:p-7">
          <h3 className="text-xl font-black text-stone-900">Security Notes</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <p className="rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-700">
              We never store full card details on local client state.
            </p>
            <p className="rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-700">
              Failed online attempts can be retried without duplicating orders.
            </p>
            <p className="rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-700">
              Payment status is tracked in order history for transparency.
            </p>
            <p className="rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-700">
              COD availability depends on location and order value rules.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

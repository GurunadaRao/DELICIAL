import { Mail, MessageSquareText, ShieldCheck, Timer } from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

export default function EmailSupport() {
  const topics = [
    "Order issues",
    "Reservation updates",
    "Refund requests",
    "Partnership queries",
    "Feedback and suggestions",
    "General support",
  ];

  return (
    <div className="app-page-bg">
      <Navbar />
      <main className="app-page-main">
        <section className="relative overflow-hidden rounded-3xl border border-black/10 bg-red-700 p-6 text-white shadow-lg sm:p-9">
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/20 blur-xl" />
          <div className="absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-black/15 blur-2xl" />

          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-100">
              Contact Us
            </p>
            <h1 className="mt-2 text-4xl font-black sm:text-5xl">
              Email Support
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-white/95 sm:text-base">
              Reach us for anything from order help to service feedback. Our
              support team reviews every message and responds with practical
              next steps.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="mailto:support@delicial.com"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50"
              >
                <Mail size={16} /> support@delicial.com
              </a>
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium">
                <Timer size={15} /> Typical response: within 4 hours
              </span>
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-[1.25fr,1fr]">
          <article className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-black text-stone-900">
              What To Include
            </h2>
            <div className="mt-4 space-y-3">
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-4">
                <p className="font-semibold text-stone-900">Order Reference</p>
                <p className="mt-1 text-sm text-stone-600">
                  Add your order ID or reservation code so we can verify details
                  quickly.
                </p>
              </div>
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-4">
                <p className="font-semibold text-stone-900">Clear Context</p>
                <p className="mt-1 text-sm text-stone-600">
                  Mention date, time, and issue summary for a faster resolution.
                </p>
              </div>
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-4">
                <p className="font-semibold text-stone-900">
                  Preferred Contact
                </p>
                <p className="mt-1 text-sm text-stone-600">
                  Tell us if you prefer email or callback follow-up.
                </p>
              </div>
            </div>
          </article>

          <article className="rounded-3xl border border-black/10 bg-stone-900 p-6 text-white shadow-lg">
            <h3 className="text-lg font-black">Support Promise</h3>
            <div className="mt-4 space-y-3 text-sm">
              <p className="rounded-lg bg-white/10 p-3">
                <span className="font-semibold text-red-200">Priority:</span>{" "}
                Active orders and reservation-day issues.
              </p>
              <p className="rounded-lg bg-white/10 p-3">
                <span className="font-semibold text-red-200">Security:</span>{" "}
                Your data is handled under strict privacy controls.
              </p>
              <p className="rounded-lg bg-white/10 p-3">
                <span className="font-semibold text-red-200">Escalation:</span>{" "}
                Complex requests are routed to senior support.
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
              <ShieldCheck size={14} /> Verified Support Team
            </div>
          </article>
        </section>

        <section className="mt-4 rounded-3xl border border-black/10 bg-white p-5 shadow-sm sm:p-6">
          <h3 className="text-lg font-black text-stone-900">Popular Topics</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {topics.map((topic) => (
              <span
                key={topic}
                className="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700"
              >
                <MessageSquareText size={13} /> {topic}
              </span>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

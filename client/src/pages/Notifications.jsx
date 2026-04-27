import { useMemo, useState } from "react";
import {
  Bell,
  CalendarCheck,
  CircleCheckBig,
  Filter,
  ShoppingBag,
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import { getJSON } from "../utils/storage";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "order", label: "Orders" },
  { id: "reservation", label: "Reservations" },
];

const toDateValue = (value) => {
  const date = value ? new Date(value) : null;
  const time = date?.getTime();
  return Number.isFinite(time) ? time : 0;
};

const getStatusTone = (status) => {
  const normalized = String(status || "").toLowerCase();

  if (
    normalized.includes("paid") ||
    normalized.includes("success") ||
    normalized.includes("confirmed")
  ) {
    return "text-emerald-700 bg-emerald-50 border-emerald-200";
  }

  if (normalized.includes("cancel") || normalized.includes("failed")) {
    return "text-red-700 bg-red-50 border-red-200";
  }

  return "text-stone-700 bg-stone-100 border-stone-200";
};

export default function Notifications() {
  const [activeFilter, setActiveFilter] = useState("all");

  const allActivities = useMemo(() => {
    const orders = getJSON("orderHistory", []).map((order) => ({
      id: `order-${order._id || Math.random().toString(36).slice(2)}`,
      type: "order",
      title: `Order #${order._id || "N/A"} updated`,
      subtitle: `Total: Rs ${order.totalAmount || 0}`,
      status: order.paymentStatus || "Pending",
      createdAt: order.createdAt || new Date().toISOString(),
      icon: ShoppingBag,
    }));

    const reservations = getJSON("reservationHistory", []).map(
      (reservation) => ({
        id: `reservation-${reservation._id || Math.random().toString(36).slice(2)}`,
        type: "reservation",
        title: `Reservation #${reservation._id || "N/A"} activity`,
        subtitle: `${reservation.date || "Date TBD"} at ${reservation.time || "Time TBD"} • ${reservation.guests || 1} guests`,
        status: reservation.status || "Confirmed",
        createdAt: reservation.createdAt || new Date().toISOString(),
        icon: CalendarCheck,
      }),
    );

    return [...orders, ...reservations].sort(
      (a, b) => toDateValue(b.createdAt) - toDateValue(a.createdAt),
    );
  }, []);

  const filteredActivities = useMemo(() => {
    if (activeFilter === "all") return allActivities;
    return allActivities.filter((item) => item.type === activeFilter);
  }, [allActivities, activeFilter]);

  const orderCount = allActivities.filter(
    (item) => item.type === "order",
  ).length;
  const reservationCount = allActivities.filter(
    (item) => item.type === "reservation",
  ).length;

  return (
    <div className="app-page-bg">
      <Navbar />
      <main className="app-page-main">
        <section className="rounded-3xl border border-black/10 bg-stone-900 p-6 text-white shadow-lg sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-200">
            Activity Center
          </p>
          <h1 className="mt-2 text-4xl font-black sm:text-5xl">
            Notifications
          </h1>
          <p className="mt-3 max-w-3xl text-sm text-stone-200 sm:text-base">
            Track all recorded updates for orders and reservations in one
            responsive feed.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
            <Bell size={16} /> Live activity history
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-3">
          <SummaryCard
            label="Total Activities"
            value={String(allActivities.length)}
            icon={CircleCheckBig}
          />
          <SummaryCard
            label="Order Updates"
            value={String(orderCount)}
            icon={ShoppingBag}
          />
          <SummaryCard
            label="Reservation Updates"
            value={String(reservationCount)}
            icon={CalendarCheck}
          />
        </section>

        <section className="mt-6 rounded-3xl border border-black/10 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-2xl font-black text-stone-900">
              Recent Activity
            </h2>
            <div className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 p-1">
              <span className="inline-flex items-center gap-1 px-2 text-xs font-semibold uppercase tracking-wide text-stone-500">
                <Filter size={13} /> Filter
              </span>
              {FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveFilter(item.id)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                    activeFilter === item.id
                      ? "bg-stone-900 text-white"
                      : "text-stone-600 hover:bg-stone-200"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {filteredActivities.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-stone-300 bg-stone-50 p-8 text-center">
              <p className="text-lg font-semibold text-stone-900">
                No activities recorded yet
              </p>
              <p className="mt-1 text-sm text-stone-600">
                Once you place orders or create reservations, updates will
                appear here.
              </p>
            </div>
          ) : (
            <div className="mt-6 grid gap-3">
              {filteredActivities.map((activity) => {
                const Icon = activity.icon;

                return (
                  <article
                    key={activity.id}
                    className="rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-3">
                        <div className="inline-flex rounded-lg bg-white p-2 text-red-600 border border-stone-200">
                          <Icon size={18} />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-stone-900">
                            {activity.title}
                          </h3>
                          <p className="mt-1 text-sm text-stone-600">
                            {activity.subtitle}
                          </p>
                          <p className="mt-1 text-xs text-stone-500">
                            {new Date(activity.createdAt).toLocaleString()}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`inline-flex w-fit rounded-full border px-3 py-1 text-xs font-semibold ${getStatusTone(activity.status)}`}
                      >
                        {activity.status}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}

function SummaryCard({ label, value, icon: Icon }) {
  void Icon;

  return (
    <div className="rounded-3xl border border-black/10 bg-white p-5 shadow-sm">
      <div className="inline-flex rounded-lg bg-red-50 p-2 text-red-600">
        <Icon size={18} />
      </div>
      <p className="mt-3 text-sm text-stone-500">{label}</p>
      <p className="text-2xl font-black text-stone-900">{value}</p>
    </div>
  );
}

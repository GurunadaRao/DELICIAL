import {
  AlertCircle,
  BarChart3,
  Briefcase,
  CheckCircle,
  Clock,
  CreditCard,
  Folder,
  Package,
  Percent,
  Settings,
  Sparkles,
  Truck,
  Users,
  UtensilsCrossed,
  Zap,
} from "lucide-react";

const sectionConfig = {
  overview: {
    title: "Overview",
    kicker: "Admin Home",
    description:
      "A clean snapshot of the restaurant operation with simple, readable placeholders.",
    accent: "red",
    stats: [
      { label: "Open orders", value: "18", icon: AlertCircle },
      { label: "Daily revenue", value: "₹18.4K", icon: CreditCard },
      { label: "Menu items", value: "36", icon: UtensilsCrossed },
      { label: "Staff active", value: "12", icon: Users },
    ],
    highlights: [
      "Peak time orders are trending higher in the evening.",
      "Most recent menu updates were published today.",
      "Reservations remain stable for the current week.",
    ],
    checklist: [
      "Review pending orders",
      "Verify menu availability",
      "Check reservation queue",
    ],
  },
  orders: {
    title: "Orders",
    kicker: "Live Operations",
    description:
      "Simple order management placeholders for dine-in, takeaway, and delivery queues.",
    accent: "amber",
    stats: [
      { label: "Pending", value: "7", icon: AlertCircle },
      { label: "Preparing", value: "5", icon: Clock },
      { label: "Ready", value: "4", icon: CheckCircle },
      { label: "Delivered", value: "102", icon: Truck },
    ],
    highlights: [
      "Order #104 is currently in preparation.",
      "Takeaway orders are the most active channel today.",
      "No cancelled orders in the last hour.",
    ],
    checklist: [
      "Filter by order type",
      "Update status",
      "Inspect order details",
    ],
  },
  menu: {
    title: "Menu",
    kicker: "Catalog",
    description:
      "Placeholder menu administration page for categories, items, and availability updates.",
    accent: "emerald",
    stats: [
      { label: "Categories", value: "8", icon: Folder },
      { label: "Featured", value: "12", icon: Sparkles },
      { label: "Available", value: "31", icon: Package },
      { label: "Offline", value: "5", icon: AlertCircle },
    ],
    highlights: [
      "Soups and starters make up the largest visible category cluster.",
      "A few items are temporarily unavailable for the day.",
      "Featured items are ready to be promoted on the public menu.",
    ],
    checklist: [
      "Edit categories",
      "Toggle availability",
      "Highlight featured dishes",
    ],
  },
  kitchen: {
    title: "Kitchen",
    kicker: "Prep Board",
    description:
      "A minimal kitchen dashboard placeholder for queue management and station status.",
    accent: "blue",
    stats: [
      { label: "Queue", value: "11", icon: Clock },
      { label: "Rush items", value: "3", icon: Zap },
      { label: "Stations", value: "4", icon: Briefcase },
      { label: "On hold", value: "1", icon: AlertCircle },
    ],
    highlights: [
      "Grill station is the busiest right now.",
      "Most prep tickets are within target time.",
      "One order is paused for confirmation.",
    ],
    checklist: ["Review prep queue", "Assign station", "Track completion"],
  },
  inventory: {
    title: "Inventory",
    kicker: "Stock",
    description:
      "A simple inventory placeholder for stock levels, suppliers, and low-stock alerts.",
    accent: "violet",
    stats: [
      { label: "Low stock", value: "6", icon: AlertCircle },
      { label: "Out of stock", value: "2", icon: Package },
      { label: "Suppliers", value: "4", icon: Truck },
      { label: "Restock ETA", value: "Today", icon: Clock },
    ],
    highlights: [
      "Tomatoes and paneer need a quick reorder.",
      "Most staples are currently well stocked.",
      "Local vendor deliveries are expected this afternoon.",
    ],
    checklist: [
      "Check low stock",
      "Confirm supplier call",
      "Update stock levels",
    ],
  },
  customers: {
    title: "Customers",
    kicker: "Guest View",
    description:
      "A clean customer dashboard placeholder for segments, feedback, and loyalty trends.",
    accent: "rose",
    stats: [
      { label: "Regulars", value: "48", icon: Users },
      { label: "New today", value: "9", icon: Sparkles },
      { label: "VIP", value: "11", icon: Percent },
      { label: "Feedback", value: "24", icon: AlertCircle },
    ],
    highlights: [
      "Repeat visitors remain the largest group.",
      "A new promotion can be sent to high-value guests.",
      "Recent feedback is mostly positive.",
    ],
    checklist: ["Review segments", "Send offer", "Read feedback"],
  },
  analytics: {
    title: "Analytics",
    kicker: "Insights",
    description:
      "A lightweight analytics placeholder for sales, timing, and item performance snapshots.",
    accent: "orange",
    stats: [
      { label: "Sales today", value: "₹18.4K", icon: CreditCard },
      { label: "Top item", value: "Soups", icon: BarChart3 },
      { label: "Peak hour", value: "8 PM", icon: Clock },
      { label: "Avg time", value: "18m", icon: Zap },
    ],
    highlights: [
      "Dinner time continues to outperform lunch volume.",
      "Starter categories are the most clicked in the menu.",
      "Average order time is stable this week.",
    ],
    checklist: ["Check daily sales", "Review top items", "Inspect peak hours"],
  },
  staff: {
    title: "Staff",
    kicker: "Team",
    description:
      "A simple staff management placeholder for roles, shifts, and attendance notes.",
    accent: "slate",
    stats: [
      { label: "Chefs", value: "4", icon: Briefcase },
      { label: "Waiters", value: "5", icon: Users },
      { label: "Managers", value: "2", icon: Settings },
      { label: "On shift", value: "9", icon: CheckCircle },
    ],
    highlights: [
      "Kitchen and floor coverage is balanced for the day.",
      "Attendance review is pending for one shift.",
      "Manager approvals are up to date.",
    ],
    checklist: ["Check shifts", "Review attendance", "Update roles"],
  },
  settings: {
    title: "Settings",
    kicker: "Configuration",
    description:
      "A minimal settings placeholder for payments, hours, and integration controls.",
    accent: "neutral",
    stats: [
      { label: "Payments", value: "Active", icon: CreditCard },
      { label: "Hours", value: "Updated", icon: Clock },
      { label: "Integrations", value: "3", icon: Package },
      { label: "Notifications", value: "On", icon: Sparkles },
    ],
    highlights: [
      "Core configuration is stable and ready for review.",
      "Payment setup is already connected.",
      "Notifications are enabled for admin alerts.",
    ],
    checklist: [
      "Review payment settings",
      "Check opening hours",
      "Audit integrations",
    ],
  },
};

const accentStyles = {
  red: "bg-red-50 text-red-700 border-red-100",
  amber: "bg-amber-50 text-amber-700 border-amber-100",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
  blue: "bg-blue-50 text-blue-700 border-blue-100",
  violet: "bg-violet-50 text-violet-700 border-violet-100",
  rose: "bg-rose-50 text-rose-700 border-rose-100",
  orange: "bg-orange-50 text-orange-700 border-orange-100",
  slate: "bg-slate-50 text-slate-700 border-slate-100",
  neutral: "bg-stone-50 text-stone-700 border-stone-100",
};

function AdminSectionPage({ section }) {
  const config = sectionConfig[section] || {
    title: section
      ? `${section.charAt(0).toUpperCase()}${section.slice(1)}`
      : "Admin",
    kicker: "Dummy Page",
    description: "Simple placeholder admin page for this route.",
    accent: "neutral",
    stats: [
      { label: "Status", value: "Ready", icon: CheckCircle },
      { label: "Items", value: "4", icon: Package },
      { label: "Notes", value: "Demo", icon: AlertCircle },
      { label: "Updates", value: "Live", icon: Clock },
    ],
    highlights: [
      "This is a route-based dummy page.",
      "You can replace it with live admin data later.",
      "The UI stays simple and consistent across sections.",
    ],
    checklist: ["Review content", "Add real data", "Connect actions"],
  };

  const statClass = accentStyles[config.accent] || accentStyles.neutral;

  return (
    <div className="min-h-screen bg-stone-100 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <section className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-red-600">
                Admin / {config.kicker}
              </p>
              <h1 className="mt-2 text-3xl font-black text-stone-900 sm:text-4xl">
                {config.title}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">
                {config.description}
              </p>
            </div>

            <div className="rounded-2xl border border-dashed border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-600">
              <p className="font-semibold text-stone-900">Dummy admin page</p>
              <p className="mt-1">
                Simple placeholder UI for {config.title.toLowerCase()}.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {config.stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <article
                key={stat.label}
                className={`rounded-2xl border bg-white p-4 shadow-sm ${statClass}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
                      {stat.label}
                    </p>
                    <p className="mt-2 text-2xl font-black text-stone-900">
                      {stat.value}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/80 p-3 shadow-sm">
                    <Icon size={20} />
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          <article className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-stone-900">Highlights</h2>
            <div className="mt-4 space-y-3">
              {config.highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl bg-stone-50 px-4 py-3 text-sm text-stone-600"
                >
                  {item}
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-stone-900">Quick Actions</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {config.checklist.map((item, index) => (
                <div
                  key={item}
                  className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-900 text-white text-sm font-bold">
                      {index + 1}
                    </div>
                    <p className="text-sm font-medium text-stone-700">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}

export default AdminSectionPage;

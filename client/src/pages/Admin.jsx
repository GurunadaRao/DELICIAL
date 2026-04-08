import { useMemo } from "react";
import { BarChart3, Package, IndianRupee, ShoppingBag } from "lucide-react";
import { productsData } from "../data/products";

function AdminDashboard() {
  const orders = useMemo(
    () => JSON.parse(localStorage.getItem("orderHistory") || "[]"),
    [],
  );

  const stats = useMemo(() => {
    const totalRevenue = orders.reduce(
      (sum, order) => sum + (order.totalAmount || 0),
      0,
    );
    const totalItems = orders.reduce(
      (sum, order) =>
        sum +
        (order.orderItems || []).reduce(
          (inner, item) => inner + (item.qty || 0),
          0,
        ),
      0,
    );

    return {
      totalOrders: orders.length,
      totalRevenue,
      totalItems,
      totalProducts: productsData.length,
    };
  }, [orders]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-100 via-white to-stone-100 px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-red-600 font-semibold">
            Operations
          </p>
          <h1 className="mt-2 text-4xl font-black text-stone-900">
            Admin Dashboard
          </h1>
          <p className="mt-2 text-stone-600">
            Local snapshot of products and order activity.
          </p>
        </div>

        <section className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Orders"
            value={stats.totalOrders}
            icon={ShoppingBag}
          />
          <StatCard
            title="Total Revenue"
            value={`₹${stats.totalRevenue}`}
            icon={IndianRupee}
          />
          <StatCard
            title="Items Sold"
            value={stats.totalItems}
            icon={BarChart3}
          />
          <StatCard
            title="Products"
            value={stats.totalProducts}
            icon={Package}
          />
        </section>

        <section className="mt-6 rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-stone-900">Recent Orders</h2>
          {orders.length === 0 ? (
            <p className="mt-3 text-stone-500">No orders placed yet.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {orders.slice(0, 8).map((order) => (
                <div
                  key={order._id}
                  className="rounded-xl border border-stone-200 bg-stone-50 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-stone-900">
                      Order #{order._id}
                    </p>
                    <p className="font-semibold text-red-600">
                      ₹{order.totalAmount}
                    </p>
                  </div>
                  <p className="text-sm text-stone-500 mt-1">
                    {new Date(order.createdAt).toLocaleString()} •{" "}
                    {order.paymentStatus || "Pending"}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon }) {
  return (
    <article className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
      <div className="inline-flex rounded-lg bg-red-50 p-2 text-red-600">
        <Icon size={18} />
      </div>
      <p className="mt-3 text-sm text-stone-500">{title}</p>
      <p className="text-2xl font-black text-stone-900">{value}</p>
    </article>
  );
}

export default AdminDashboard;

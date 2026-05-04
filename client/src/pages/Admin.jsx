import { createElement, useMemo } from "react";
import {
  BarChart3,
  Package,
  IndianRupee,
  ShoppingBag,
  Users,
  Clock,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { useDashboardStats } from "../admin/hooks/useDashboardStats";
import { useOrders } from "../admin/hooks/useOrders";

function AdminDashboard() {
  const {
    stats,
    loading: statsLoading,
    refresh: refreshStats,
  } = useDashboardStats(true);
  const {
    orders,
    loading: ordersLoading,
    refresh: refreshOrders,
  } = useOrders({
    limit: 8,
  });

  const displayStats = useMemo(() => {
    if (!stats) {
      return {
        totalOrders: 0,
        totalRevenue: 0,
        totalItems: 0,
        totalProducts: 0,
        pendingOrders: 0,
        preparingOrders: 0,
        activeReservations: 0,
        totalCustomers: 0,
      };
    }

    return {
      totalOrders: stats.orders.today,
      totalRevenue: stats.revenue.today,
      totalItems: stats.orders.today,
      totalProducts: stats.activeProducts,
      pendingOrders: stats.pendingOrders,
      preparingOrders: stats.preparingOrders,
      activeReservations: stats.activeReservations,
      totalCustomers: stats.totalCustomers,
    };
  }, [stats]);

  const handleRefresh = () => {
    refreshStats();
    refreshOrders();
  };

  return (
    <div className="min-h-screen bg-stone-100 px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-red-600 font-semibold">
                Operations
              </p>
              <h1 className="mt-2 text-4xl font-black text-stone-900">
                Admin Dashboard
              </h1>
              <p className="mt-2 text-stone-600">
                Real-time restaurant operations overview
              </p>
            </div>
            <button
              onClick={handleRefresh}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-stone-200 hover:bg-stone-50 transition-colors"
            >
              <RefreshCw
                size={16}
                className={`${statsLoading ? "animate-spin" : ""}`}
              />
              <span className="text-sm font-medium">Refresh</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <section className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Today's Orders"
            value={displayStats.totalOrders}
            icon={ShoppingBag}
            loading={statsLoading}
          />
          <StatCard
            title="Today's Revenue"
            value={`₹${displayStats.totalRevenue.toLocaleString()}`}
            icon={IndianRupee}
            loading={statsLoading}
          />
          <StatCard
            title="Pending Orders"
            value={displayStats.pendingOrders}
            icon={AlertCircle}
            loading={statsLoading}
            variant="warning"
          />
          <StatCard
            title="Active Products"
            value={displayStats.totalProducts}
            icon={Package}
            loading={statsLoading}
          />
        </section>

        {/* Additional Stats Row */}
        <section className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Preparing"
            value={displayStats.preparingOrders}
            icon={Clock}
            loading={statsLoading}
            variant="info"
          />
          <StatCard
            title="Active Reservations"
            value={displayStats.activeReservations}
            icon={Users}
            loading={statsLoading}
            variant="info"
          />
          <StatCard
            title="Total Customers"
            value={displayStats.totalCustomers}
            icon={Users}
            loading={statsLoading}
          />
          <StatCard
            title="Weekly Orders"
            value={stats?.orders?.week || 0}
            icon={BarChart3}
            loading={statsLoading}
          />
        </section>

        {/* Recent Orders */}
        <section className="mt-6 rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-stone-900">Recent Orders</h2>
            <span className="text-sm text-stone-500">
              {ordersLoading ? "Loading..." : `${orders.length} orders`}
            </span>
          </div>
          {ordersLoading ? (
            <div className="flex items-center justify-center py-12">
              <RefreshCw size={24} className="animate-spin text-stone-400" />
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag size={48} className="mx-auto text-stone-300 mb-4" />
              <p className="text-stone-500">No orders placed yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((order) => (
                <OrderCard key={order._id} order={order} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon: Icon,
  loading = false,
  variant = "default",
}) {
  const variantColors = {
    default: "bg-red-50 text-red-600",
    warning: "bg-amber-50 text-amber-600",
    info: "bg-blue-50 text-blue-600",
  };

  return (
    <article className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
      <div className={`inline-flex rounded-lg ${variantColors[variant]} p-2`}>
        {createElement(Icon, { size: 18 })}
      </div>
      <p className="mt-3 text-sm text-stone-500">{title}</p>
      {loading ? (
        <div className="mt-1 h-8 w-24 bg-stone-200 animate-pulse rounded" />
      ) : (
        <p className="text-2xl font-black text-stone-900">{value}</p>
      )}
    </article>
  );
}

function OrderCard({ order }) {
  const statusColors = {
    Placed: "bg-amber-100 text-amber-700",
    Preparing: "bg-blue-100 text-blue-700",
    "Out for Delivery": "bg-purple-100 text-purple-700",
    Delivered: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700",
  };

  const paymentStatusColors = {
    Pending: "text-amber-600",
    Paid: "text-green-600",
    Failed: "text-red-600",
  };

  return (
    <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 hover:border-stone-300 transition-colors">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <p className="font-semibold text-stone-900">
            Order #{order.orderId || order._id?.slice(-6).toUpperCase()}
          </p>
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${
              statusColors[order.status] || "bg-stone-100 text-stone-700"
            }`}
          >
            {order.status}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <p className="font-semibold text-red-600">₹{order.totalAmount}</p>
          <p
            className={`text-sm font-medium ${
              paymentStatusColors[order.paymentStatus] || "text-stone-500"
            }`}
          >
            {order.paymentStatus}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4 mt-2 text-sm text-stone-500 flex-wrap">
        <span>{order.customer?.name || "Guest"}</span>
        <span>•</span>
        <span>{order.itemCount || 0} items</span>
        <span>•</span>
        <span>
          {order.createdAt ? new Date(order.createdAt).toLocaleString() : "N/A"}
        </span>
      </div>
    </div>
  );
}

export default AdminDashboard;

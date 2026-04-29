import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User,
  Phone,
  Mail,
  MapPin,
  LogOut,
  Save,
  ShieldCheck,
  Bell,
  ShoppingBag,
  CalendarClock,
  CircleCheckBig,
  BadgeIndianRupee,
  CalendarCheck,
  House,
  Trash2,
} from "lucide-react";
import { toast } from "react-hot-toast";
import { getJSON, setJSON } from "../utils/storage";
import { clearAuth } from "../utils/auth";
import axios from "../utils/axios";
import { getApiErrorMessage } from "../utils/apiError";
import { isValidPhone10, normalizePhoneInput } from "../utils/validators";
import { useAuthStore } from "../store/authStore";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

void motion;

const defaultAvatar =
  "https://cdn.pixabay.com/photo/2021/11/24/05/19/user-6820232_1280.png";

const PROFILE_SYNC_META_KEY = "profileSyncMeta";
const PROFILE_SYNC_TTL_MS = 5 * 60 * 1000;

let profileSyncInFlight = null;

const getLastProfileSyncAt = () => {
  const meta = getJSON(PROFILE_SYNC_META_KEY, null);

  if (typeof meta === "number") {
    return meta;
  }

  if (meta && typeof meta.lastSyncedAt === "number") {
    return meta.lastSyncedAt;
  }

  return 0;
};

const shouldRefreshProfileCache = () => {
  const lastSyncedAt = getLastProfileSyncAt();
  if (!lastSyncedAt) return true;
  return Date.now() - lastSyncedAt > PROFILE_SYNC_TTL_MS;
};

function Profile() {
  const navigate = useNavigate();
  const authToken = useAuthStore((state) => state.token);
  const authUser = useAuthStore((state) => state.user);
  const [editing, setEditing] = useState(false);
  const [activeSection, setActiveSection] = useState("profile");
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    address: "",
    photoURL: defaultAvatar,
  });
  const [isResolvingLocation, setIsResolvingLocation] = useState(false);

  const [orderHistory, setOrderHistory] = useState(() =>
    getJSON("orderHistory", []),
  );
  const [reservationHistory, setReservationHistory] = useState(() =>
    getJSON("reservationHistory", []),
  );

  useEffect(() => {
    const token = authToken || localStorage.getItem("token");
    const user = authUser || getJSON("user", null);
    const savedProfile = getJSON("userProfile", null);

    if (!token || !user) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    setProfile({
      name: savedProfile?.name || user.name || "",
      email: savedProfile?.email || user.email || "",
      phone: savedProfile?.phone || "",
      city: savedProfile?.city || "",
      address: savedProfile?.address || "",
      photoURL: user.photoURL || defaultAvatar,
    });

    const syncServerData = async ({ force = false } = {}) => {
      if (!force && !shouldRefreshProfileCache()) {
        return;
      }

      if (profileSyncInFlight) {
        return profileSyncInFlight;
      }

      profileSyncInFlight = (async () => {
        try {
          const [meResponse, ordersResponse, reservationsResponse] =
            await Promise.all([
              axios.get("/auth/me"),
              axios.get("/orders/my"),
              axios.get("/reservations/my"),
            ]);

          const me = meResponse.data?.data;
          const serverOrders = ordersResponse.data?.data || [];
          const serverReservations = reservationsResponse.data?.data || [];

          if (me) {
            const nextProfile = {
              name: me.name || "",
              email: me.email || "",
              phone: me.phone || "",
              city: me.city || "",
              address: me.address || "",
              photoURL: me.photoURL || defaultAvatar,
            };

            setProfile(nextProfile);
            setJSON("userProfile", nextProfile);

            const localUser = getJSON("user", {});
            setJSON("user", {
              ...localUser,
              ...me,
              _id: me.id,
            });
          }

          setOrderHistory(serverOrders);
          setReservationHistory(serverReservations);
          setJSON("orderHistory", serverOrders);
          setJSON("reservationHistory", serverReservations);
          setJSON(PROFILE_SYNC_META_KEY, { lastSyncedAt: Date.now() });
        } catch {
          // Keep local fallback data when API is unavailable.
        } finally {
          profileSyncInFlight = null;
        }
      })();

      return profileSyncInFlight;
    };

    syncServerData();

    const handleWindowFocus = () => {
      syncServerData();
    };

    window.addEventListener("focus", handleWindowFocus);
    return () => {
      window.removeEventListener("focus", handleWindowFocus);
    };
  }, [navigate, authToken, authUser]);

  const [savedAddresses, setSavedAddresses] = useState(() =>
    getJSON("savedAddresses", []),
  );

  const totalSpend = useMemo(
    () =>
      orderHistory.reduce(
        (sum, item) => sum + Number(item.totalAmount || 0),
        0,
      ),
    [orderHistory],
  );

  const successfulOrders = useMemo(
    () =>
      orderHistory.filter((item) => {
        const status = String(item.paymentStatus || "").toLowerCase();
        return status === "paid" || status === "success";
      }).length,
    [orderHistory],
  );

  const getCurrentPosition = () =>
    new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 10000,
      });
    });

  const reverseGeocode = async (lat, lng) => {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&addressdetails=1`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Reverse geocoding failed");
    }

    const payload = await response.json();
    const address = payload?.address || {};
    const city =
      address.city || address.town || address.village || address.county || "";
    const streetParts = [
      address.house_number,
      address.road || address.suburb || address.neighbourhood,
    ].filter(Boolean);

    return {
      city,
      addressLine: streetParts.join(" ").trim() || payload?.display_name || "",
    };
  };

  const handleSelectCurrentLocation = async () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported in this browser");
      return;
    }

    try {
      setIsResolvingLocation(true);

      const position = await getCurrentPosition();
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      const resolved = await reverseGeocode(lat, lng);

      setProfile((prev) => ({
        ...prev,
        city: resolved.city || prev.city,
        address:
          resolved.addressLine ||
          prev.address ||
          `Lat ${lat.toFixed(5)}, Lng ${lng.toFixed(5)}`,
      }));

      toast.success("Current location selected");
    } catch {
      toast.error("Unable to fetch your current location");
    } finally {
      setIsResolvingLocation(false);
    }
  };

  const saveProfile = async () => {
    if (!profile.name.trim()) {
      toast.error("Name cannot be empty");
      return;
    }

    if (profile.phone && !isValidPhone10(profile.phone)) {
      toast.error("Phone number must be exactly 10 digits");
      return;
    }

    try {
      const response = await axios.patch("/auth/me", {
        name: profile.name,
        phone: profile.phone,
        city: profile.city,
        address: profile.address,
        photoURL: profile.photoURL,
      });

      const serverProfile = response.data?.data;
      const nextProfile = {
        name: serverProfile?.name || profile.name,
        email: profile.email,
        phone: serverProfile?.phone || profile.phone,
        city: serverProfile?.city || profile.city,
        address: serverProfile?.address || profile.address,
        photoURL: serverProfile?.photoURL || profile.photoURL,
      };

      setProfile(nextProfile);
      setJSON("userProfile", nextProfile);

      const user = getJSON("user", {});
      setJSON("user", {
        ...user,
        ...serverProfile,
        email: profile.email,
      });
      setJSON(PROFILE_SYNC_META_KEY, { lastSyncedAt: Date.now() });
    } catch (error) {
      const message = getApiErrorMessage(
        error,
        "Unable to save profile on server. Saved locally.",
      );
      toast.error(message);

      setJSON("userProfile", profile);

      const user = getJSON("user", {});
      setJSON("user", { ...user, name: profile.name, email: profile.email });
    }

    setEditing(false);
    toast.success("Profile updated");
  };

  const logout = () => {
    clearAuth();
    toast.success("Logged out");
    navigate("/login");
  };

  const removeSavedAddress = (addressId) => {
    const next = savedAddresses.filter((item) => item.id !== addressId);
    setSavedAddresses(next);
    setJSON("savedAddresses", next);
    toast.success("Address removed");
  };

  return (
    <div className="app-page-bg relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top_left,_rgba(220,38,38,0.12),_transparent_38%),radial-gradient(circle_at_top_right,_rgba(251,191,36,0.10),_transparent_32%)]" />
      <Navbar />
      <main className="app-page-main relative z-10">
        <div className="space-y-6">
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="app-surface-card overflow-hidden border border-stone-200/80 bg-white/90 p-5 shadow-[0_24px_80px_rgba(17,24,39,0.08)] sm:p-6"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative h-24 w-24 sm:h-28 sm:w-28 rounded-[32px] p-1 bg-gradient-to-br from-red-500 via-amber-400 to-red-200 shadow-lg">
                  <img
                    src={profile.photoURL}
                    alt="Profile"
                    className="h-full w-full rounded-[28px] object-cover border border-white/70"
                  />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-stone-500 font-semibold">
                    Account Overview
                  </p>
                  <h1 className="mt-1 text-3xl sm:text-4xl font-black text-stone-950 tracking-tight">
                    {profile.name || "Guest User"}
                  </h1>
                  <p className="text-sm text-stone-600 mt-2 max-w-xl">
                    Manage your profile details, track activity, and keep your
                    saved data in one place.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                      <CircleCheckBig size={14} />
                      Profile Verified
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-600">
                      <Mail size={14} />
                      {profile.email || "No email available"}
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={logout}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-stone-950 px-5 py-3 text-white text-sm font-semibold shadow-md transition hover:-translate-y-0.5 hover:bg-black hover:shadow-xl"
              >
                <LogOut size={16} /> Logout
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
              <StatCard
                icon={ShoppingBag}
                label="Total Orders"
                value={String(orderHistory.length)}
              />
              <StatCard
                icon={CircleCheckBig}
                label="Successful"
                value={String(successfulOrders)}
              />
              <StatCard
                icon={BadgeIndianRupee}
                label="Total Spend"
                value={`₹${totalSpend}`}
              />
              <StatCard
                icon={CalendarClock}
                label="Member Since"
                value={new Date().getFullYear().toString()}
              />
            </div>
          </motion.section>

          <div className="grid lg:grid-cols-4 gap-6">
            <motion.aside
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="app-surface-card p-4 lg:col-span-1 h-fit border border-stone-200/80 bg-white/90 shadow-[0_16px_60px_rgba(17,24,39,0.06)] lg:sticky lg:top-28"
            >
              <p className="px-2 pb-2 text-xs uppercase tracking-wide text-stone-500 font-semibold">
                Profile Sections
              </p>
              <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
                <SectionButton
                  active={activeSection === "profile"}
                  onClick={() => setActiveSection("profile")}
                  icon={User}
                  label="Profile"
                />
                <SectionButton
                  active={activeSection === "security"}
                  onClick={() => setActiveSection("security")}
                  icon={ShieldCheck}
                  label="Security"
                />
                <SectionButton
                  active={activeSection === "notifications"}
                  onClick={() => setActiveSection("notifications")}
                  icon={Bell}
                  label="Notifications"
                />
                <SectionButton
                  active={activeSection === "orders"}
                  onClick={() => setActiveSection("orders")}
                  icon={ShoppingBag}
                  label="Orders"
                />
                <SectionButton
                  active={activeSection === "reservations"}
                  onClick={() => setActiveSection("reservations")}
                  icon={CalendarCheck}
                  label="Reservations"
                />
                <SectionButton
                  active={activeSection === "addresses"}
                  onClick={() => setActiveSection("addresses")}
                  icon={House}
                  label="Addresses"
                />
              </div>
            </motion.aside>

            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-3 app-surface-card p-5 sm:p-6 border border-stone-200/80 bg-white/90 shadow-[0_16px_60px_rgba(17,24,39,0.06)]"
            >
              {activeSection === "profile" && (
                <>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div>
                      <h2 className="text-2xl font-black text-stone-950">
                        Personal Information
                      </h2>
                      <p className="mt-1 text-sm text-stone-500">
                        Keep your account details up to date.
                      </p>
                    </div>
                    {!editing ? (
                      <button
                        onClick={() => setEditing(true)}
                        className="rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                      >
                        Edit
                      </button>
                    ) : (
                      <button
                        onClick={saveProfile}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-rose-500 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-xl"
                      >
                        <Save size={14} /> Save
                      </button>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <Field
                      icon={User}
                      label="Name"
                      value={profile.name}
                      setValue={(v) => setProfile((p) => ({ ...p, name: v }))}
                      disabled={!editing}
                    />
                    <Field
                      icon={Mail}
                      label="Email"
                      value={profile.email}
                      setValue={(v) => setProfile((p) => ({ ...p, email: v }))}
                      disabled={!editing}
                    />
                    <Field
                      icon={Phone}
                      label="Phone"
                      value={profile.phone}
                      setValue={(v) =>
                        setProfile((p) => ({
                          ...p,
                          phone: normalizePhoneInput(v),
                        }))
                      }
                      disabled={!editing}
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                    />
                    <Field
                      icon={MapPin}
                      label="City"
                      value={profile.city}
                      setValue={(v) => setProfile((p) => ({ ...p, city: v }))}
                      disabled={!editing}
                    />
                    <div className="md:col-span-2">
                      {editing && (
                        <button
                          type="button"
                          onClick={handleSelectCurrentLocation}
                          disabled={isResolvingLocation}
                          className="mb-3 inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          <MapPin size={14} />
                          {isResolvingLocation
                            ? "Detecting location..."
                            : "Select current location"}
                        </button>
                      )}
                      <Field
                        icon={MapPin}
                        label="Address"
                        value={profile.address}
                        setValue={(v) =>
                          setProfile((p) => ({ ...p, address: v }))
                        }
                        disabled={!editing}
                      />
                    </div>
                  </div>
                </>
              )}

              {activeSection === "security" && (
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-stone-900">
                    Security
                  </h2>
                  <InfoCard
                    icon={ShieldCheck}
                    title="Password"
                    text="Use at least 8 characters with letters, numbers, and symbols for stronger account security."
                  />
                  <InfoCard
                    icon={Mail}
                    title="Email Verification"
                    text="Your primary email is used for account recovery and booking confirmations."
                  />
                </div>
              )}

              {activeSection === "notifications" && (
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-stone-900">
                    Notifications
                  </h2>
                  <InfoCard
                    icon={Bell}
                    title="Order Updates"
                    text="Get live updates for order status, preparation, and delivery milestones."
                  />
                  <InfoCard
                    icon={CalendarClock}
                    title="Reservation Alerts"
                    text="Receive reminders before reservation timings and special event schedules."
                  />
                </div>
              )}

              {activeSection === "orders" && (
                <div>
                  <h3 className="text-2xl font-bold text-stone-900">
                    Recent Orders
                  </h3>
                  {orderHistory.length === 0 ? (
                    <p className="mt-3 text-stone-500">No orders yet.</p>
                  ) : (
                    <div className="mt-4 grid sm:grid-cols-2 gap-3">
                      {orderHistory.slice(0, 6).map((order) => (
                        <div
                          key={order._id}
                          className="rounded-xl border border-stone-200 bg-stone-50 p-4"
                        >
                          <div className="flex items-center justify-between">
                            <p className="font-semibold text-stone-900">
                              Order #{order._id}
                            </p>
                            <p className="text-sm text-stone-600">
                              ₹{order.totalAmount}
                            </p>
                          </div>
                          <p className="text-sm text-stone-500 mt-1">
                            {new Date(order.createdAt).toLocaleString()} •{" "}
                            {order.paymentStatus}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeSection === "reservations" && (
                <div>
                  <h3 className="text-2xl font-bold text-stone-900">
                    Reservation History
                  </h3>
                  {reservationHistory.length === 0 ? (
                    <p className="mt-3 text-stone-500">No reservations yet.</p>
                  ) : (
                    <div className="mt-4 grid sm:grid-cols-2 gap-3">
                      {reservationHistory.slice(0, 6).map((reservation) => (
                        <div
                          key={reservation._id}
                          className="rounded-xl border border-stone-200 bg-stone-50 p-4"
                        >
                          <div className="flex items-center justify-between">
                            <p className="font-semibold text-stone-900">
                              Reservation #{reservation._id}
                            </p>
                            <p className="text-sm text-stone-600">
                              {reservation.status}
                            </p>
                          </div>
                          <p className="text-sm text-stone-600 mt-1">
                            {reservation.date} at {reservation.time} •{" "}
                            {reservation.guests} guests
                          </p>
                          <p className="text-xs text-stone-500 mt-1">
                            {new Date(reservation.createdAt).toLocaleString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeSection === "addresses" && (
                <div>
                  <h3 className="text-2xl font-bold text-stone-900">
                    Saved Addresses
                  </h3>
                  {savedAddresses.length === 0 ? (
                    <p className="mt-3 text-stone-500">
                      No saved addresses yet. Add one during checkout.
                    </p>
                  ) : (
                    <div className="mt-4 grid sm:grid-cols-2 gap-3">
                      {savedAddresses.map((address) => (
                        <div
                          key={address.id}
                          className="rounded-xl border border-stone-200 bg-stone-50 p-4"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="font-semibold text-stone-900">
                                {address.label ||
                                  `${address.street}, ${address.city}`}
                              </p>
                              <p className="text-sm text-stone-600 mt-1">
                                {address.street}, {address.city} -{" "}
                                {address.pincode}
                              </p>
                              <p className="text-xs text-stone-500 mt-1">
                                {address.name} • {address.phone}
                              </p>
                              {address.location?.lat &&
                              address.location?.lng ? (
                                <p className="text-xs text-stone-500 mt-1">
                                  {address.location.lat.toFixed(5)},{" "}
                                  {address.location.lng.toFixed(5)}
                                </p>
                              ) : null}
                            </div>

                            <button
                              onClick={() => removeSavedAddress(address.id)}
                              className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2 py-1 text-xs text-stone-700 hover:border-red-300 hover:text-red-600"
                            >
                              <Trash2 size={12} /> Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </motion.section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function SectionButton({ active, onClick, icon: Icon, label }) {
  void Icon;

  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-start gap-2 rounded-full px-4 py-3 text-sm font-semibold transition ${
        active
          ? "bg-gradient-to-r from-stone-950 to-stone-800 text-white shadow-md"
          : "bg-stone-50 text-stone-700 hover:bg-stone-100 hover:text-stone-950"
      }`}
    >
      <Icon size={15} />
      {label}
    </button>
  );
}

function StatCard({ icon: Icon, label, value }) {
  void Icon;

  return (
    <div className="rounded-[28px] border border-stone-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-stone-950 text-white shadow-sm">
        <Icon size={15} />
      </div>
      <p className="mt-2 text-xs text-stone-500">{label}</p>
      <p className="text-lg font-black text-stone-950">{value}</p>
    </div>
  );
}

function InfoCard({ icon: Icon, title, text }) {
  void Icon;

  return (
    <div className="rounded-[24px] border border-stone-200 bg-stone-50/90 p-4">
      <div className="inline-flex items-center gap-2 text-stone-950 font-semibold">
        <Icon size={16} />
        {title}
      </div>
      <p className="mt-2 text-sm text-stone-600">{text}</p>
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  value,
  setValue,
  disabled,
  type = "text",
  inputMode,
  maxLength,
}) {
  void Icon;

  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold text-stone-700">
        {label}
      </span>
      <div className="flex items-center gap-3 rounded-full border border-stone-300 bg-white px-4 py-3 shadow-sm transition focus-within:border-red-300 focus-within:ring-2 focus-within:ring-red-100">
        <Icon size={16} className="text-stone-500 shrink-0" />
        <input
          type={type}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={disabled}
          inputMode={inputMode}
          maxLength={maxLength}
          className="w-full bg-transparent outline-none text-stone-900 placeholder:text-stone-400 disabled:text-stone-500"
        />
      </div>
    </label>
  );
}

export default Profile;

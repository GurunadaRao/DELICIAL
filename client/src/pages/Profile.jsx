import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Phone, Mail, MapPin, LogOut, Save } from "lucide-react";
import { toast } from "react-hot-toast";
import { getJSON, removeKey, setJSON } from "../utils/storage";

const defaultAvatar =
  "https://cdn.pixabay.com/photo/2021/11/24/05/19/user-6820232_1280.png";

function Profile() {
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    address: "",
    photoURL: defaultAvatar,
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = getJSON("user", null);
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
  }, [navigate]);

  const orderHistory = useMemo(() => getJSON("orderHistory", []), []);

  const saveProfile = () => {
    if (!profile.name.trim()) {
      toast.error("Name cannot be empty");
      return;
    }

    setJSON("userProfile", profile);

    const user = getJSON("user", {});
    setJSON("user", { ...user, name: profile.name, email: profile.email });

    setEditing(false);
    toast.success("Profile updated");
  };

  const logout = () => {
    removeKey("token");
    removeKey("user");
    toast.success("Logged out");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-100 via-white to-stone-100 py-8 px-4">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-6">
        <motion.aside
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm"
        >
          <div className="text-center">
            <img
              src={profile.photoURL}
              alt="Profile"
              className="h-28 w-28 mx-auto rounded-full object-cover border-4 border-stone-100"
            />
            <h1 className="mt-4 text-2xl font-black text-stone-900">
              {profile.name || "Guest"}
            </h1>
            <p className="text-stone-500">{profile.email}</p>
          </div>

          <button
            onClick={logout}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-stone-900 py-3 text-white font-semibold hover:bg-black"
          >
            <LogOut size={16} /> Logout
          </button>
        </motion.aside>

        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 rounded-3xl border border-black/10 bg-white p-6 shadow-sm"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-bold text-stone-900">
              Profile Details
            </h2>
            {!editing ? (
              <button
                onClick={() => setEditing(true)}
                className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium hover:border-red-300 hover:text-red-600"
              >
                Edit
              </button>
            ) : (
              <button
                onClick={saveProfile}
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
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
              setValue={(v) => setProfile((p) => ({ ...p, phone: v }))}
              disabled={!editing}
            />
            <Field
              icon={MapPin}
              label="City"
              value={profile.city}
              setValue={(v) => setProfile((p) => ({ ...p, city: v }))}
              disabled={!editing}
            />
            <div className="md:col-span-2">
              <Field
                icon={MapPin}
                label="Address"
                value={profile.address}
                setValue={(v) => setProfile((p) => ({ ...p, address: v }))}
                disabled={!editing}
              />
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-bold text-stone-900">Recent Orders</h3>
            {orderHistory.length === 0 ? (
              <p className="mt-3 text-stone-500">No orders yet.</p>
            ) : (
              <div className="mt-4 space-y-3">
                {orderHistory.slice(0, 5).map((order) => (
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
        </motion.section>
      </div>
    </div>
  );
}

function Field({ icon: Icon, label, value, setValue, disabled }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-stone-700">
        {label}
      </span>
      <div className="flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-3 py-2">
        <Icon size={16} className="text-stone-500" />
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={disabled}
          className="w-full bg-transparent outline-none text-stone-900 disabled:text-stone-500"
        />
      </div>
    </label>
  );
}

export default Profile;

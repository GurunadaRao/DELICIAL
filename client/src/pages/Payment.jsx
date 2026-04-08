import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CreditCard, Truck, User, MapPin, Phone, Mail } from "lucide-react";
import { toast } from "react-hot-toast";
import { getJSON, removeKey, setJSON } from "../utils/storage";
import {
  isNonEmpty,
  isValidEmail,
  isValidPhone10,
  isValidPincode6,
} from "../utils/validators";

function Checkout() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    street: "",
    city: "",
    pincode: "",
  });

  useEffect(() => {
    const user = getJSON("user", null);
    if (!user) {
      toast.error("Please login to continue");
      navigate("/login");
      return;
    }

    const cart = getJSON("cart", []);

    if (!cart.length) {
      toast.error("Your cart is empty");
      navigate("/menu");
      return;
    }

    setCartItems(cart);
    setForm((prev) => ({
      ...prev,
      name: user.name || "",
      email: user.email || "",
    }));
    setLoading(false);
  }, [navigate]);

  const subtotal = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cartItems],
  );
  const tax = Math.round(subtotal * 0.1);
  const finalTotal = subtotal + tax;

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const validate = () => {
    if (!isNonEmpty(form.name)) return "Name is required";
    if (!isValidPhone10(form.phone))
      return "Enter a valid 10-digit phone number";
    if (!isValidEmail(form.email)) return "Enter a valid email";
    if (!isNonEmpty(form.street)) return "Address is required";
    if (!isNonEmpty(form.city)) return "City is required";
    if (!isValidPincode6(form.pincode)) return "Enter a valid 6-digit pincode";
    return null;
  };

  const placeOrder = async () => {
    const error = validate();
    if (error) {
      toast.error(error);
      return;
    }

    setProcessing(true);

    // Simulate payment gateway processing for better UX while staying local-first.
    if (paymentMethod === "online") {
      await new Promise((resolve) => setTimeout(resolve, 1200));
    }

    const orderData = {
      _id: `DL${Date.now().toString().slice(-8)}`,
      createdAt: new Date().toISOString(),
      paymentStatus: paymentMethod === "online" ? "Paid" : "Pending",
      totalAmount: finalTotal,
      orderItems: cartItems.map((item) => ({
        name: item.name,
        qty: item.quantity,
        price: item.price,
      })),
    };

    const orderHistory = getJSON("orderHistory", []);
    orderHistory.unshift({
      ...orderData,
      deliveryAddress: form,
      paymentMethod,
    });
    setJSON("orderHistory", orderHistory);
    setJSON("lastOrder", orderData);
    removeKey("cart");

    toast.success("Order placed successfully");

    navigate("/order-success", {
      state: {
        orderData,
        deliveryAddress: form,
        paymentMethod,
      },
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center bg-stone-100">
        <div className="h-10 w-10 animate-spin rounded-full border-b-2 border-red-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-100 via-white to-stone-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-stone-900">Checkout</h1>
          <p className="text-stone-600 mt-1">
            Complete your details and place your order
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2 rounded-3xl border border-black/10 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-bold text-stone-900 mb-4">
              Delivery Details
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                icon={User}
                value={form.name}
                onChange={(v) => handleChange("name", v)}
              />
              <Input
                label="Phone"
                icon={Phone}
                value={form.phone}
                onChange={(v) => handleChange("phone", v)}
              />
              <Input
                label="Email"
                icon={Mail}
                value={form.email}
                onChange={(v) => handleChange("email", v)}
              />
              <Input
                label="City"
                icon={MapPin}
                value={form.city}
                onChange={(v) => handleChange("city", v)}
              />
              <div className="md:col-span-2">
                <Input
                  label="Street Address"
                  icon={MapPin}
                  value={form.street}
                  onChange={(v) => handleChange("street", v)}
                />
              </div>
              <Input
                label="Pincode"
                icon={MapPin}
                value={form.pincode}
                onChange={(v) => handleChange("pincode", v)}
              />
            </div>

            <h3 className="text-lg font-semibold text-stone-900 mt-7 mb-3">
              Payment Method
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              <MethodCard
                active={paymentMethod === "cod"}
                onClick={() => setPaymentMethod("cod")}
                title="Cash On Delivery"
                subtitle="Pay when your order arrives"
                icon={Truck}
              />
              <MethodCard
                active={paymentMethod === "online"}
                onClick={() => setPaymentMethod("online")}
                title="Online Payment"
                subtitle="UPI / card simulation"
                icon={CreditCard}
              />
            </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm h-fit"
          >
            <h2 className="text-xl font-bold text-stone-900">Order Summary</h2>
            <div className="mt-4 space-y-3">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-stone-700">
                    {item.name} x{item.quantity}
                  </span>
                  <span className="font-medium text-stone-900">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2 border-t border-stone-200 pt-4 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Tax</span>
                <span>₹{tax}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-stone-900">
                <span>Total</span>
                <span>₹{finalTotal}</span>
              </div>
            </div>

            <button
              onClick={placeOrder}
              disabled={processing}
              className="mt-6 w-full rounded-xl bg-red-600 py-3 font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {processing ? "Processing..." : "Place Order"}
            </button>
          </motion.aside>
        </div>
      </div>
    </div>
  );
}

function Input({ label, icon: Icon, value, onChange }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-stone-700">
        {label}
      </span>
      <div className="flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-3 py-2 focus-within:border-red-400">
        <Icon size={16} className="text-stone-500" />
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent outline-none text-stone-900"
        />
      </div>
    </label>
  );
}

function MethodCard({ active, onClick, title, subtitle, icon: Icon }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-xl border p-4 text-left transition ${
        active
          ? "border-red-400 bg-red-50"
          : "border-stone-300 bg-stone-50 hover:border-stone-400"
      }`}
    >
      <Icon size={18} className={active ? "text-red-600" : "text-stone-600"} />
      <p className="mt-2 font-semibold text-stone-900">{title}</p>
      <p className="text-sm text-stone-600">{subtitle}</p>
    </button>
  );
}

export default Checkout;

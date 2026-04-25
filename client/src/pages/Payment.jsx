import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CreditCard,
  Truck,
  User,
  MapPin,
  Phone,
  Mail,
  LocateFixed,
  MapPinned,
  Save,
} from "lucide-react";
import { toast } from "react-hot-toast";
import { getJSON, removeKey, setJSON } from "../utils/storage";
import axios from "../utils/axios";
import { getApiErrorMessage } from "../utils/apiError";
import {
  isNonEmpty,
  normalizePhoneInput,
  normalizePincodeInput,
  isValidEmail,
  isValidPhone10,
  isValidPincode6,
} from "../utils/validators";
import {
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

function Checkout() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [saveAddress, setSaveAddress] = useState(true);
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [isResolvingLocation, setIsResolvingLocation] = useState(false);
  const [deliveryLocation, setDeliveryLocation] = useState({
    lat: 17.385,
    lng: 78.4867,
  });
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    street: "",
    landmark: "",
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
    setSavedAddresses(getJSON("savedAddresses", []));
    setForm((prev) => ({
      ...prev,
      name: user.name || "",
      phone: normalizePhoneInput(user.phone || user.mobile || ""),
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
    if (key === "phone") {
      setForm((prev) => ({ ...prev, phone: normalizePhoneInput(value) }));
      return;
    }

    if (key === "pincode") {
      setForm((prev) => ({ ...prev, pincode: normalizePincodeInput(value) }));
      return;
    }

    setForm((prev) => ({ ...prev, [key]: value }));
  };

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
      street: streetParts.join(" ").trim() || payload?.display_name || "",
      landmark: address.suburb || address.neighbourhood || "",
      pincode: normalizePincodeInput(address.postcode || ""),
    };
  };

  const handleUseCurrentLocation = async () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported in this browser");
      return;
    }

    try {
      setIsResolvingLocation(true);
      const position = await getCurrentPosition();
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;

      setDeliveryLocation({ lat, lng });

      const resolved = await reverseGeocode(lat, lng);
      setForm((prev) => ({
        ...prev,
        city: resolved.city || prev.city,
        street: resolved.street || prev.street,
        landmark: resolved.landmark || prev.landmark,
        pincode: resolved.pincode || prev.pincode,
      }));

      toast.success("Location detected and address auto-filled");
    } catch {
      toast.error("Unable to fetch your live location details");
    } finally {
      setIsResolvingLocation(false);
    }
  };

  const applySavedAddress = (addressId) => {
    setSelectedAddressId(addressId);
    const selected = savedAddresses.find((item) => item.id === addressId);
    if (!selected) return;

    setForm({
      name: selected.name || "",
      phone: normalizePhoneInput(selected.phone || ""),
      email: selected.email || "",
      street: selected.street || "",
      landmark: selected.landmark || "",
      city: selected.city || "",
      pincode: normalizePincodeInput(selected.pincode || ""),
    });

    if (selected.location?.lat && selected.location?.lng) {
      setDeliveryLocation(selected.location);
    }

    toast.success("Saved address applied");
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

    if (saveAddress) {
      const existing = getJSON("savedAddresses", []);
      const signature = `${form.street}|${form.city}|${form.pincode}`;
      const found = existing.find(
        (item) => `${item.street}|${item.city}|${item.pincode}` === signature,
      );

      if (!found) {
        const newAddress = {
          id: `addr_${Date.now()}`,
          label: `${form.street}, ${form.city}`,
          ...form,
          location: deliveryLocation,
          createdAt: new Date().toISOString(),
        };
        existing.unshift(newAddress);
        setJSON("savedAddresses", existing);
        setSavedAddresses(existing);
      }
    }

    let backendOrder = null;
    try {
      const response = await axios.post("/orders", {
        totalAmount: finalTotal,
        paymentMethod,
        paymentStatus: paymentMethod === "online" ? "Paid" : "Pending",
        orderItems: cartItems.map((item) => ({
          name: item.name,
          qty: item.quantity,
          price: item.price,
        })),
        deliveryAddress: {
          ...form,
          location: deliveryLocation,
        },
      });

      backendOrder = response.data?.data || null;
    } catch (error) {
      const message = getApiErrorMessage(
        error,
        "Unable to save order on server. Saved locally.",
      );
      toast.error(message);
    }

    const orderData = backendOrder || {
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
      deliveryAddress: {
        ...form,
        location: deliveryLocation,
      },
      paymentMethod,
    });
    setJSON("orderHistory", orderHistory);
    setJSON("lastOrder", orderData);
    removeKey("cart");

    toast.success("Order placed successfully");
    setProcessing(false);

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
    <div className="min-h-screen bg-stone-100 py-8 px-4">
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

            {savedAddresses.length > 0 && (
              <div className="mb-4 rounded-xl border border-stone-200 bg-stone-50 p-3">
                <label className="block text-sm font-medium text-stone-700 mb-1">
                  Use Saved Address
                </label>
                <select
                  value={selectedAddressId}
                  onChange={(e) => applySavedAddress(e.target.value)}
                  className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-red-400"
                >
                  <option value="">Select a saved address</option>
                  {savedAddresses.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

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
                type="tel"
                inputMode="numeric"
                maxLength={10}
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
                label="Landmark"
                icon={MapPin}
                value={form.landmark}
                onChange={(v) => handleChange("landmark", v)}
              />
              <Input
                label="Pincode"
                icon={MapPin}
                value={form.pincode}
                onChange={(v) => handleChange("pincode", v)}
                inputMode="numeric"
                maxLength={6}
              />
            </div>

            <div className="mt-6 rounded-2xl border border-black/10 bg-stone-50 p-4">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <h3 className="text-lg font-semibold text-stone-900 inline-flex items-center gap-2">
                  <MapPinned size={18} /> Live Delivery Location
                </h3>
                <button
                  type="button"
                  onClick={handleUseCurrentLocation}
                  disabled={isResolvingLocation}
                  className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
                >
                  <LocateFixed size={15} />
                  {isResolvingLocation
                    ? "Detecting location..."
                    : "Use Current Location"}
                </button>
              </div>

              <p className="mt-2 text-xs text-stone-600">
                Pin point your delivery location on map for accurate drop-off.
              </p>

              <div className="mt-3 overflow-hidden rounded-xl border border-stone-200">
                <MapContainer
                  center={deliveryLocation}
                  zoom={15}
                  style={{ height: 280, width: "100%" }}
                >
                  <MapRecenter center={deliveryLocation} />
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={deliveryLocation} icon={markerIcon} />
                  <MapClickHandler onLocationPick={setDeliveryLocation} />
                </MapContainer>
              </div>

              <p className="mt-2 text-xs text-stone-700">
                Selected: {deliveryLocation.lat.toFixed(5)},{" "}
                {deliveryLocation.lng.toFixed(5)}
              </p>
            </div>

            <label className="mt-4 inline-flex items-center gap-2 text-sm text-stone-700">
              <input
                type="checkbox"
                checked={saveAddress}
                onChange={(e) => setSaveAddress(e.target.checked)}
                className="h-4 w-4 rounded border-stone-300"
              />
              <span className="inline-flex items-center gap-1">
                <Save size={14} /> Save this address for future deliveries
              </span>
            </label>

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

function MapClickHandler({ onLocationPick }) {
  useMapEvents({
    click(event) {
      onLocationPick({ lat: event.latlng.lat, lng: event.latlng.lng });
    },
  });

  return null;
}

function MapRecenter({ center }) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, map.getZoom(), { animate: true });
  }, [center, map]);

  return null;
}

function Input({
  label,
  icon: Icon,
  value,
  onChange,
  type = "text",
  inputMode,
  maxLength,
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-stone-700">
        {label}
      </span>
      <div className="flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-3 py-2 focus-within:border-red-400">
        <Icon size={16} className="text-stone-500" />
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          inputMode={inputMode}
          maxLength={maxLength}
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

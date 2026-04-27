import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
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
  ShoppingBag,
  Info,
  Check,
} from "lucide-react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import StripePaymentForm from "../components/StripePaymentForm";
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

// UI Components
import Button from "../components/ui/Button";
import TextField from "../components/ui/TextField";
import Card from "../components/ui/Card";
import StepPanel from "../components/ui/StepPanel";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

void motion;

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

function Checkout() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [activeStep, setActiveStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState([]);

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [saveAddress] = useState(true);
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
  const [clientSecret, setClientSecret] = useState("");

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
  const deliveryFee = 25;
  const finalTotal = subtotal + tax + deliveryFee;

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
    try {
      const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&addressdetails=1`;
      const response = await fetch(url);
      if (!response.ok) throw new Error("Reverse geocoding failed");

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
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  const handleUseCurrentLocation = async () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported");
      return;
    }
    try {
      setIsResolvingLocation(true);
      const position = await getCurrentPosition();
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      setDeliveryLocation({ lat, lng });

      const resolved = await reverseGeocode(lat, lng);
      if (resolved) {
        setForm((prev) => ({
          ...prev,
          city: resolved.city || prev.city,
          street: resolved.street || prev.street,
          landmark: resolved.landmark || prev.landmark,
          pincode: resolved.pincode || prev.pincode,
        }));
        toast.success("Location detected!");
      }
    } catch {
      toast.error("Unable to fetch your location");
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
    toast.success("Address applied");
  };

  const validateStep1 = () => {
    if (!isNonEmpty(form.name)) return "Name is required";
    if (!isValidPhone10(form.phone)) return "Valid phone required";
    if (!isValidEmail(form.email)) return "Valid email required";
    if (!isNonEmpty(form.street)) return "Address is required";
    if (!isNonEmpty(form.city)) return "City is required";
    if (!isValidPincode6(form.pincode)) return "Valid pincode required";
    return null;
  };

  const nextStep = () => {
    if (activeStep === 1) {
      const err = validateStep1();
      if (err) {
        toast.error(err);
        return;
      }
    }
    setCompletedSteps([...new Set([...completedSteps, activeStep])]);
    setActiveStep(activeStep + 1);

    if (activeStep === 2 && paymentMethod === "online") {
      fetchPaymentIntent();
    }
  };

  const fetchPaymentIntent = async () => {
    try {
      const response = await axios.post("/payments/create-payment-intent", {
        amount: finalTotal,
      });
      setClientSecret(response.data.data.clientSecret);
    } catch (error) {
      console.error("Failed to fetch payment intent:", error);
      toast.error("Failed to initialize payment. Please try again.");
    }
  };

  const placeOrder = async (stripePaymentIntent = null) => {
    setProcessing(true);

    // If online payment succeeded, use the payment intent ID
    const isOnlinePaid =
      paymentMethod === "online" && stripePaymentIntent?.status === "succeeded";

    if (saveAddress) {
      const existing = getJSON("savedAddresses", []);
      const signature = `${form.street}|${form.city}|${form.pincode}`;
      if (
        !existing.find(
          (i) => `${i.street}|${i.city}|${i.pincode}` === signature,
        )
      ) {
        const newAddress = {
          id: `addr_${Date.now()}`,
          label: `${form.street}, ${form.city}`,
          ...form,
          location: deliveryLocation,
          createdAt: new Date().toISOString(),
        };
        existing.unshift(newAddress);
        setJSON("savedAddresses", existing);
      }
    }

    let backendOrder = null;
    try {
      const response = await axios.post("/orders", {
        totalAmount: finalTotal,
        paymentMethod,
        paymentStatus: isOnlinePaid ? "Paid" : "Pending",
        stripePaymentId: stripePaymentIntent?.id,
        orderItems: cartItems.map((item) => ({
          name: item.name,
          qty: item.quantity,
          price: item.price,
        })),
        deliveryAddress: { ...form, location: deliveryLocation },
      });
      backendOrder = response.data?.data;
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Order saved locally."));
    }

    const orderData = backendOrder || {
      _id: `DL${Date.now().toString().slice(-8)}`,
      createdAt: new Date().toISOString(),
      paymentStatus: isOnlinePaid ? "Paid" : "Pending",
      totalAmount: finalTotal,
      orderItems: cartItems.map((i) => ({
        name: i.name,
        qty: i.quantity,
        price: i.price,
      })),
    };

    const history = getJSON("orderHistory", []);
    history.unshift({
      ...orderData,
      deliveryAddress: { ...form, location: deliveryLocation },
      paymentMethod,
    });
    setJSON("orderHistory", history);
    setJSON("lastOrder", orderData);
    removeKey("cart");

    toast.success("Order placed!");
    setProcessing(false);
    navigate("/order-success", {
      state: { orderData, deliveryAddress: form, paymentMethod },
    });
  };

  if (loading)
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );

  return (
    <div className="min-h-screen bg-surface-container">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 pt-24 pb-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column: Progressive Stepper */}
          <div className="lg:col-span-2 space-y-4">
            <header className="mb-6">
              <h1 className="text-3xl font-bold text-on-surface">Checkout</h1>
              <p className="text-on-surface-variant">
                Complete these steps to finalize your order
              </p>
            </header>

            {/* Step 1: Address & Location */}
            <StepPanel
              title="Delivery Address"
              stepNumber={1}
              isActive={activeStep === 1}
              isCompleted={completedSteps.includes(1)}
              onEdit={() => setActiveStep(1)}
              summary={
                isNonEmpty(form.street) ? `${form.street}, ${form.city}` : null
              }
            >
              <div className="space-y-6">
                {savedAddresses.length > 0 && (
                  <div className="p-4 rounded-md bg-surface-container border border-outline-variant">
                    <label className="block text-sm font-semibold mb-2">
                      Use Saved Address
                    </label>
                    <select
                      value={selectedAddressId}
                      onChange={(e) => applySavedAddress(e.target.value)}
                      className="w-full h-12 rounded-sm border border-outline bg-surface px-3 outline-none focus:border-primary"
                    >
                      <option value="">New Address</option>
                      {savedAddresses.map((addr) => (
                        <option key={addr.id} value={addr.id}>
                          {addr.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-4">
                  <TextField
                    label="Full Name"
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                  />
                  <TextField
                    label="Phone Number"
                    value={form.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    maxLength={10}
                  />
                  <TextField
                    label="Email"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                  />
                  <TextField
                    label="City"
                    value={form.city}
                    onChange={(e) => handleChange("city", e.target.value)}
                  />
                  <div className="md:col-span-2">
                    <TextField
                      label="Street Address"
                      value={form.street}
                      onChange={(e) => handleChange("street", e.target.value)}
                    />
                  </div>
                  <TextField
                    label="Landmark (Optional)"
                    value={form.landmark}
                    onChange={(e) => handleChange("landmark", e.target.value)}
                  />
                  <TextField
                    label="Pincode"
                    value={form.pincode}
                    onChange={(e) => handleChange("pincode", e.target.value)}
                    maxLength={6}
                  />
                </div>

                <Card variant="outlined" className="space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2 font-semibold">
                      <MapPinned size={18} /> Confirm Location
                    </div>
                    <Button
                      variant="tonal"
                      iconPrefix={LocateFixed}
                      onClick={handleUseCurrentLocation}
                      disabled={isResolvingLocation}
                    >
                      {isResolvingLocation
                        ? "Locating..."
                        : "Use Current Location"}
                    </Button>
                  </div>
                  <div className="h-64 rounded-sm overflow-hidden border border-outline-variant">
                    <MapContainer
                      center={deliveryLocation}
                      zoom={15}
                      style={{ height: "100%", width: "100%" }}
                    >
                      <MapRecenter center={deliveryLocation} />
                      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                      <Marker position={deliveryLocation} icon={markerIcon} />
                      <MapClickHandler onLocationPick={setDeliveryLocation} />
                    </MapContainer>
                  </div>
                </Card>

                <Card
                  variant="filled"
                  className="bg-primary/5 border border-primary/10"
                >
                  <h4 className="text-sm font-bold flex items-center gap-2 mb-2">
                    <Info size={16} /> Address Quality Tips
                  </h4>
                  <ul className="text-xs space-y-1 text-on-surface-variant">
                    <li className="flex items-center gap-2">
                      <Check size={12} className="text-primary" /> Street +
                      landmark clearly mentioned
                    </li>
                    <li className="flex items-center gap-2">
                      <Check size={12} className="text-primary" /> Pincode and
                      city are accurate
                    </li>
                    <li className="flex items-center gap-2">
                      <Check size={12} className="text-primary" />{" "}
                      Floor/apartment details included
                    </li>
                  </ul>
                </Card>

                <div className="flex justify-end">
                  <Button onClick={nextStep}>Save and Continue</Button>
                </div>
              </div>
            </StepPanel>

            {/* Step 2: Payment Method */}
            <StepPanel
              title="Payment Method"
              stepNumber={2}
              isActive={activeStep === 2}
              isCompleted={completedSteps.includes(2)}
              onEdit={() => setActiveStep(2)}
              summary={
                paymentMethod === "cod" ? "Cash on Delivery" : "Online Payment"
              }
            >
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <Card
                    variant={paymentMethod === "cod" ? "tonal" : "outlined"}
                    className={`cursor-pointer border-2 transition-all ${paymentMethod === "cod" ? "border-primary" : "border-outline-variant hover:border-primary/50"}`}
                    onClick={() => setPaymentMethod("cod")}
                  >
                    <div className="flex items-start gap-4">
                      <Truck className="mt-1" />
                      <div>
                        <h4 className="font-bold">Cash on Delivery</h4>
                        <p className="text-sm text-on-surface-variant">
                          Pay in cash when rider arrives
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card
                    variant={paymentMethod === "online" ? "tonal" : "outlined"}
                    className={`cursor-pointer border-2 transition-all ${paymentMethod === "online" ? "border-primary" : "border-outline-variant hover:border-primary/50"}`}
                    onClick={() => setPaymentMethod("online")}
                  >
                    <div className="flex items-start gap-4">
                      <CreditCard className="mt-1" />
                      <div>
                        <h4 className="font-bold">Online Payment</h4>
                        <p className="text-sm text-on-surface-variant">
                          UPI, Credit/Debit Cards
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>

                <div className="bg-surface-container-high p-4 rounded-md border border-outline-variant flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-full text-primary">
                      <CreditCard size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Secure SSL Encryption</p>
                      <p className="text-xs text-on-surface-variant">
                        PCI-aligned secure handling
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-8 h-5 bg-surface-variant rounded-sm opacity-50"></div>
                    <div className="w-8 h-5 bg-surface-variant rounded-sm opacity-50"></div>
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <Button variant="text" onClick={() => setActiveStep(1)}>
                    Back
                  </Button>
                  <Button onClick={nextStep}>
                    {paymentMethod === "online"
                      ? "Initialize Payment"
                      : "Select Payment"}
                  </Button>
                </div>
              </div>
            </StepPanel>

            {/* Step 3: Final Review & Payment */}
            <StepPanel
              title={
                paymentMethod === "online" ? "Secure Payment" : "Final Review"
              }
              stepNumber={3}
              isActive={activeStep === 3}
              isCompleted={completedSteps.includes(3)}
              onEdit={() => setActiveStep(3)}
            >
              <div className="space-y-6">
                {paymentMethod === "online" ? (
                  clientSecret ? (
                    <Elements stripe={stripePromise} options={{ clientSecret }}>
                      <StripePaymentForm
                        total={finalTotal}
                        onPaymentSuccess={(paymentIntent) =>
                          placeOrder(paymentIntent)
                        }
                      />
                    </Elements>
                  ) : (
                    <div className="flex flex-col items-center justify-center p-12 space-y-4">
                      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                      <p className="text-on-surface-variant font-medium">
                        Securing payment session...
                      </p>
                    </div>
                  )
                ) : (
                  <>
                    <Card variant="filled" className="bg-surface-container/50">
                      <h4 className="font-bold mb-2">Order Review</h4>
                      <p className="text-sm text-on-surface-variant">
                        By clicking "Place Order", you agree to our terms of
                        service and delivery policy.
                      </p>
                    </Card>

                    <div className="flex justify-end gap-3">
                      <Button variant="text" onClick={() => setActiveStep(2)}>
                        Back
                      </Button>
                      <Button
                        onClick={() => placeOrder()}
                        disabled={processing}
                      >
                        {processing
                          ? "Confirming..."
                          : `Place Order • ₹${finalTotal}`}
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </StepPanel>
          </div>

          {/* Right Column: Order Summary Sidebar */}
          <aside className="space-y-6">
            <Card variant="elevated" className="sticky top-24">
              <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
                <ShoppingBag size={22} /> Order Summary
              </h2>

              <div className="max-h-[300px] overflow-y-auto space-y-4 mb-6 pr-2">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-start gap-4 text-sm"
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-on-surface">
                        {item.name}
                      </p>
                      <p className="text-xs text-on-surface-variant">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="font-medium">₹{item.price * item.quantity}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-t border-outline-variant pt-4 text-sm">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Taxes (10%)</span>
                  <span>₹{tax}</span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Delivery Fee</span>
                  <span>₹{deliveryFee}</span>
                </div>
                <div className="flex justify-between text-xl font-black text-on-surface pt-2">
                  <span>Total</span>
                  <span className="text-primary">₹{finalTotal}</span>
                </div>
              </div>

              {activeStep < 3 && (
                <Button
                  className="w-full mt-8"
                  onClick={
                    activeStep === 1
                      ? nextStep
                      : activeStep === 2
                        ? nextStep
                        : undefined
                  }
                >
                  Continue to {activeStep === 1 ? "Payment" : "Review"}
                </Button>
              )}

              {activeStep === 3 && paymentMethod !== "online" && (
                <Button
                  className="w-full mt-8"
                  onClick={() => placeOrder()}
                  disabled={processing}
                >
                  {processing ? "Processing..." : `Pay ₹${finalTotal}`}
                </Button>
              )}

              {activeStep === 3 && paymentMethod === "online" && (
                <p className="text-center text-xs text-on-surface-variant mt-8">
                  Please complete the payment form on the left.
                </p>
              )}
            </Card>

            <div className="text-center">
              <p className="text-xs text-on-surface-variant">
                100% Safe and Secure Payments
              </p>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}

// Leaflet Helpers
function MapClickHandler({ onLocationPick }) {
  useMapEvents({
    click(e) {
      onLocationPick({ lat: e.latlng.lat, lng: e.latlng.lng });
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

export default Checkout;

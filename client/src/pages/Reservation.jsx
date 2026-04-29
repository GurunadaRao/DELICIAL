import { useEffect, useState } from "react";
import {
  BadgeIndianRupee,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Mail,
  MapPin,
  Phone,
  User,
  Users,
  Utensils,
  Info,
  LayoutGrid,
} from "lucide-react";
import { toast } from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import Button from "../components/ui/Button";
import TextField from "../components/ui/TextField";
import TextArea from "../components/ui/TextArea";
import Card from "../components/ui/Card";
import Chip from "../components/ui/Chip";
import {
  isNonEmpty,
  isValidEmail,
  isValidPhone10,
  normalizePhoneInput,
} from "../utils/validators";
import { getJSON, setJSON } from "../utils/storage";
import axios from "../utils/axios";
import { getApiErrorMessage } from "../utils/apiError";

void motion;

const steps = [
  { id: 1, title: "Restaurant", subtitle: "Select location" },
  { id: 2, title: "Details", subtitle: "Who's visiting" },
  { id: 3, title: "Schedule", subtitle: "Date & Time" },
  { id: 4, title: "Preferences", subtitle: "Special notes" },
  { id: 5, title: "Review", subtitle: "Confirm booking" },
];

const restaurants = [
  {
    id: "andheri-west",
    name: "Delicial Andheri West",
    area: "Andheri West, Mumbai",
    address: "SV Road, near Infinity Mall",
    waitTime: "20-25 min",
  },
  {
    id: "powai",
    name: "Delicial Powai",
    area: "Powai, Mumbai",
    address: "Hiranandani Gardens, Central Avenue",
    waitTime: "15-20 min",
  },
  {
    id: "bandra",
    name: "Delicial Bandra",
    area: "Bandra West, Mumbai",
    address: "Hill Road, near Elco Arcade",
    waitTime: "25-30 min",
  },
];

const RESERVATION_FEE = 60;

function Reservation() {
  const navigate = useNavigate();
  const location = useLocation();
  const defaultRestaurant = restaurants[0];
  const now = new Date();
  const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const [form, setForm] = useState({
    restaurantId: defaultRestaurant.id,
    restaurantName: defaultRestaurant.name,
    name: "",
    phone: "",
    email: "",
    guests: "2",
    date: "",
    time: "",
    occasion: "Casual Dining",
    notes: "",
  });
  const [step, setStep] = useState(1);
  const [pendingReservation, setPendingReservation] = useState(null);
  const [showPaymentInfo, setShowPaymentInfo] = useState(false);
  const [errors, setErrors] = useState({});

  const clearError = (field) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validateReservation = (targetStep = step) => {
    const nextErrors = {};
    const guestsCount = Number(form.guests);

    if (targetStep >= 1 && !form.restaurantId) {
      nextErrors.restaurantId = "Select a restaurant";
    }

    if (targetStep >= 2) {
      if (!isNonEmpty(form.name) || form.name.trim().length < 2) {
        nextErrors.name = "Enter your full name";
      }
      if (!isValidPhone10(form.phone)) {
        nextErrors.phone = "Enter a valid 10-digit phone number";
      }
      if (!isValidEmail(form.email)) {
        nextErrors.email = "Enter a valid email address";
      }
    }

    if (targetStep >= 3) {
      if (!form.date) {
        nextErrors.date = "Select a date";
      } else if (form.date < todayIso) {
        nextErrors.date = "Date cannot be in the past";
      }

      if (!form.time) {
        nextErrors.time = "Select a time";
      } else if (form.date && form.time) {
        const chosenDateTime = new Date(`${form.date}T${form.time}`);
        if (Number.isNaN(chosenDateTime.getTime())) {
          nextErrors.time = "Select a valid time";
        } else if (chosenDateTime < new Date()) {
          nextErrors.time = "Reservation time must be in the future";
        }
      }

      if (!Number.isInteger(guestsCount) || guestsCount < 1) {
        nextErrors.guests = "Guest count must be at least 1";
      } else if (guestsCount > 20) {
        nextErrors.guests = "Guest count cannot exceed 20";
      }
    }

    if (targetStep >= 4 && form.notes.trim().length > 250) {
      nextErrors.notes = "Special requests must be 250 characters or less";
    }

    return nextErrors;
  };

  useEffect(() => {
    const user = getJSON("user", null);
    if (user) {
      setForm((prev) => ({
        ...prev,
        name: user.name || prev.name,
        email: user.email || prev.email,
        phone: normalizePhoneInput(user.phone || ""),
      }));
    }
  }, []);

  useEffect(() => {
    const paymentSuccess = location.state?.reservationPaymentSuccess;
    if (paymentSuccess) {
      toast.success("Reservation payment confirmed!");
      setStep(1);
      navigate("/reservation", { replace: true, state: null });
    }
  }, [location.state, navigate]);

  const handleNext = () => {
    const nextErrors = validateReservation(step);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      toast.error(Object.values(nextErrors)[0]);
      return;
    }
    setErrors({});
    setStep((s) => Math.min(5, s + 1));
  };

  const handlePrev = () => setStep((s) => Math.max(1, s - 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validateReservation(4);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      toast.error(Object.values(nextErrors)[0]);
      return;
    }
    try {
      const response = await axios.post("/reservations", {
        ...form,
        guests: Number(form.guests),
      });
      const reservation = response.data?.data || {
        ...form,
        _id: `RSV${Date.now()}`,
        status: "Confirmed",
      };

      const history = getJSON("reservationHistory", []);
      history.unshift(reservation);
      setJSON("reservationHistory", history);

      setPendingReservation(reservation);
      setShowPaymentInfo(true);
    } catch (err) {
      toast.error(
        getApiErrorMessage(err, "Reservation failed. Please try again."),
      );
    }
  };

  return (
    <div className="min-h-screen bg-surface-container">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 pt-32 pb-12">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Progress Sidebar */}
          <div className="lg:col-span-3 space-y-6">
            <header>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-3xl font-black text-on-surface tracking-tight">
                    Reservation
                  </h1>
                  <p className="text-on-surface-variant text-sm mt-1">
                    Book your table in 5 easy steps
                  </p>
                </div>
                <Button
                  variant="outlined"
                  className="h-11 px-4 min-w-0"
                  iconPrefix={Clock3}
                  onClick={() => setStep(3)}
                >
                  Go to Schedule
                </Button>
              </div>
            </header>

            <nav className="space-y-2">
              {steps.map((s) => (
                <button
                  key={s.id}
                  onClick={() => step > s.id && setStep(s.id)}
                  disabled={step < s.id}
                  className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all ${
                    step === s.id
                      ? "bg-secondary-container text-on-secondary-container shadow-sm"
                      : step > s.id
                        ? "text-primary cursor-pointer hover:bg-primary/5"
                        : "text-on-surface-variant opacity-50 cursor-default"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      step === s.id
                        ? "bg-primary text-on-primary"
                        : step > s.id
                          ? "bg-primary/10 text-primary"
                          : "bg-surface-variant text-on-surface-variant"
                    }`}
                  >
                    {step > s.id ? <CheckCircle2 size={16} /> : s.id}
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold leading-none">{s.title}</p>
                    <p className="text-[10px] mt-1 opacity-70 uppercase tracking-wider">
                      {s.subtitle}
                    </p>
                  </div>
                </button>
              ))}
            </nav>

            <Card
              variant="filled"
              className="bg-primary/5 border border-primary/10 p-4"
            >
              <div className="flex items-start gap-3">
                <Info size={18} className="text-primary mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-primary uppercase">
                    Reservation Fee
                  </p>
                  <p className="text-sm text-on-surface mt-1">
                    A fee of ₹{RESERVATION_FEE} is applicable to secure your
                    slot.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {step === 1 && (
                  <div className="grid gap-4">
                    <h2 className="text-2xl font-bold text-on-surface">
                      Choose a Restaurant
                    </h2>
                    <div className="grid md:grid-cols-2 gap-4">
                      {restaurants.map((r) => (
                        <Card
                          key={r.id}
                          variant={
                            form.restaurantId === r.id ? "tonal" : "outlined"
                          }
                          className={`cursor-pointer border-2 transition-all ${form.restaurantId === r.id ? "border-primary" : "hover:border-primary/50"}`}
                          onClick={() =>
                            setForm((p) => ({
                              ...p,
                              restaurantId: r.id,
                              restaurantName: r.name,
                            }))
                          }
                        >
                          <div className="flex justify-between items-start">
                            <div className="space-y-1">
                              <h3 className="font-bold flex items-center gap-2">
                                <Building2 size={18} /> {r.name}
                              </h3>
                              <p className="text-sm text-on-surface-variant flex items-center gap-1.5">
                                <MapPin size={14} /> {r.area}
                              </p>
                              <p className="text-xs text-on-surface-variant opacity-70">
                                {r.address}
                              </p>
                            </div>
                            <Chip label={r.waitTime} variant="filter" />
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-on-surface">
                      Guest Information
                    </h2>
                    <div className="grid md:grid-cols-2 gap-4">
                      <TextField
                        label="Full Name"
                        icon={User}
                        value={form.name}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, name: e.target.value }))
                        }
                        required
                      />
                      <TextField
                        label="Phone Number"
                        icon={Phone}
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            phone: normalizePhoneInput(e.target.value),
                          }))
                        }
                        maxLength={10}
                        required
                      />
                      <div className="md:col-span-2">
                        <TextField
                          label="Email Address"
                          icon={Mail}
                          type="email"
                          value={form.email}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, email: e.target.value }))
                          }
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold text-on-surface">
                        Schedule
                      </h2>
                      <p className="text-sm text-on-surface-variant mt-1">
                        Pick your reservation time and party size here.
                      </p>
                    </div>

                    <Card
                      variant="filled"
                      className="border border-outline-variant space-y-5"
                    >
                      <div className="grid gap-4">
                        <TextField
                          label="Date"
                          icon={CalendarDays}
                          type="date"
                          value={form.date}
                          min={todayIso}
                          error={errors.date}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, date: e.target.value }))
                          }
                          onBlur={() => clearError("date")}
                          required
                        />
                        <TextField
                          label="Time"
                          icon={Clock3}
                          type="time"
                          value={form.time}
                          error={errors.time}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, time: e.target.value }))
                          }
                          onBlur={() => clearError("time")}
                          required
                        />
                        <TextField
                          label="Guests"
                          icon={Users}
                          type="number"
                          min="1"
                          max="20"
                          value={form.guests}
                          error={errors.guests}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, guests: e.target.value }))
                          }
                          onBlur={() => clearError("guests")}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-bold text-on-surface-variant">
                          Occasion
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {[
                            "Casual Dining",
                            "Birthday",
                            "Anniversary",
                            "Business",
                            "Gathering",
                          ].map((o) => (
                            <Chip
                              key={o}
                              label={o}
                              selected={form.occasion === o}
                              onClick={() =>
                                setForm((p) => ({ ...p, occasion: o }))
                              }
                            />
                          ))}
                        </div>
                      </div>

                      <div className="rounded-3xl bg-primary/5 border border-primary/10 p-4">
                        <p className="text-sm text-on-surface-variant">
                          Seating is assigned by the restaurant after your
                          booking is confirmed.
                        </p>
                        <p className="mt-2 text-xs text-on-surface-variant">
                          Special requests are optional and limited to 250
                          characters.
                        </p>
                      </div>
                    </Card>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-on-surface">
                      Preferences
                    </h2>
                    <TextArea
                      label="Special Requests"
                      value={form.notes}
                      error={errors.notes}
                      maxLength={250}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, notes: e.target.value }))
                      }
                      onBlur={() => clearError("notes")}
                      placeholder=" "
                    />
                  </div>
                )}

                {step === 5 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-on-surface">
                      Review & Confirm
                    </h2>
                    <Card
                      variant="filled"
                      className="grid md:grid-cols-2 gap-6 p-6"
                    >
                      <ReviewDetail
                        label="Restaurant"
                        value={form.restaurantName}
                        icon={Building2}
                      />
                      <ReviewDetail
                        label="Date & Time"
                        value={`${form.date} at ${form.time}`}
                        icon={CalendarDays}
                      />
                      <ReviewDetail
                        label="Guests"
                        value={`${form.guests} People`}
                        icon={Users}
                      />
                      <ReviewDetail
                        label="Seating"
                        value="Assigned by restaurant"
                        icon={LayoutGrid}
                      />
                      <ReviewDetail
                        label="Contact"
                        value={`${form.name} (${form.phone})`}
                        icon={User}
                      />
                      <div className="md:col-span-2">
                        <ReviewDetail
                          label="Occasion & Notes"
                          value={`${form.occasion}${form.notes ? ` • ${form.notes}` : ""}`}
                          icon={Utensils}
                        />
                      </div>
                    </Card>
                  </div>
                )}

                <div className="flex justify-between items-center pt-8 border-t border-outline-variant">
                  <Button
                    variant="text"
                    onClick={handlePrev}
                    disabled={step === 1}
                    iconPrefix={ChevronLeft}
                  >
                    Back
                  </Button>
                  {step < 5 ? (
                    <Button onClick={handleNext} iconSuffix={ChevronRight}>
                      Continue
                    </Button>
                  ) : (
                    <Button onClick={handleSubmit} iconPrefix={Utensils}>
                      Confirm Reservation
                    </Button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPaymentInfo && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full max-w-md"
            >
              <Card
                variant="elevated"
                className="p-8 !rounded-[32px] space-y-6"
              >
                <div className="text-center space-y-2">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <BadgeIndianRupee size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-on-surface">
                    Secure Your Table
                  </h3>
                  <p className="text-on-surface-variant">
                    Complete the reservation by paying a small fee.
                  </p>
                </div>

                <div className="bg-surface-container rounded-2xl p-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-on-surface-variant">
                      Reservation Fee
                    </span>
                    <span className="font-bold">₹{RESERVATION_FEE}</span>
                  </div>
                  <div className="h-px bg-outline-variant" />
                  <p className="text-xs text-on-surface-variant">
                    This fee is non-refundable and ensures your table is blocked
                    specifically for you.
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <Button
                    onClick={() =>
                      navigate("/reservation/payment-options", {
                        state: {
                          reservation: pendingReservation,
                          amount: RESERVATION_FEE,
                        },
                      })
                    }
                  >
                    Pay ₹{RESERVATION_FEE} Now
                  </Button>
                  <Button
                    variant="text"
                    onClick={() => setShowPaymentInfo(false)}
                  >
                    Pay Later
                  </Button>
                </div>
              </Card>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

function ReviewDetail({ label, value, icon: Icon }) {
  void Icon;

  return (
    <div className="flex gap-4">
      <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center text-primary shrink-0">
        <Icon size={20} />
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
          {label}
        </p>
        <p className="text-on-surface font-medium">{value}</p>
      </div>
    </div>
  );
}

export default Reservation;

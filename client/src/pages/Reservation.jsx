import { useEffect, useState } from "react";
import {
  BadgeIndianRupee,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  MapPin,
  User,
  Users,
} from "lucide-react";
import { toast } from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import {
  isNonEmpty,
  isValidEmail,
  isValidPhone10,
  normalizePhoneInput,
} from "../utils/validators";
import { getJSON, setJSON } from "../utils/storage";
import axios from "../utils/axios";
import { getApiErrorMessage } from "../utils/apiError";
import StorysetIllustration from "../components/StorysetIllustration";
import { storysetIllustrations } from "../data/storysetIllustrations";

const steps = [
  {
    id: 1,
    title: "Restaurant",
    subtitle: "Choose your preferred outlet",
  },
  {
    id: 2,
    title: "Guest Details",
    subtitle: "Who is visiting",
  },
  {
    id: 3,
    title: "Schedule",
    subtitle: "Pick date and time",
  },
  {
    id: 4,
    title: "Preferences",
    subtitle: "Special requests",
  },
  {
    id: 5,
    title: "Review",
    subtitle: "Confirm booking",
  },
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
  const [reservationSuccess, setReservationSuccess] = useState(null);

  useEffect(() => {
    const user = getJSON("user", null);
    const userProfile = getJSON("userProfile", null);

    if (user) {
      setForm((prev) => ({
        ...prev,
        name: user.name || prev.name,
        email: user.email || prev.email,
        phone:
          normalizePhoneInput(userProfile?.phone || user.phone || "") ||
          prev.phone,
      }));
      return;
    }

    if (userProfile?.phone) {
      setForm((prev) => ({
        ...prev,
        phone: normalizePhoneInput(userProfile.phone),
      }));
    }
  }, []);

  useEffect(() => {
    const paymentSuccess = location.state?.reservationPaymentSuccess;
    if (!paymentSuccess) return;

    setReservationSuccess(paymentSuccess);
    setShowPaymentInfo(false);
    setPendingReservation(null);

    toast.success("Reservation successful");

    setForm((prev) => ({
      ...prev,
      name: "",
      phone: "",
      email: "",
      guests: "2",
      date: "",
      time: "",
      occasion: "Casual Dining",
      notes: "",
    }));
    setStep(1);

    navigate("/reservation", { replace: true, state: null });
  }, [location.state, navigate]);

  const stepValidation = (currentStep) => {
    if (currentStep === 1) {
      if (!isNonEmpty(form.restaurantId)) {
        return "Please select a restaurant";
      }
    }

    if (currentStep === 2) {
      if (!isNonEmpty(form.name)) return "Please enter your name";
      if (!isValidPhone10(form.phone)) {
        return "Enter a valid 10-digit phone number";
      }
      if (!isValidEmail(form.email)) return "Enter a valid email";
    }

    if (currentStep === 3) {
      if (!form.date) return "Please select a date";
      if (!form.time) return "Please select a time";
      if (Number(form.guests) < 1) return "Guests must be at least 1";
    }

    return null;
  };

  const nextStep = () => {
    const error = stepValidation(step);
    if (error) {
      toast.error(error);
      return;
    }
    setStep((prev) => Math.min(5, prev + 1));
  };

  const prevStep = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = stepValidation(1) || stepValidation(2) || stepValidation(3);
    if (error) {
      toast.error(error);
      return;
    }

    let backendReservation = null;
    try {
      const response = await axios.post("/reservations", {
        ...form,
        guests: Number(form.guests),
      });
      backendReservation = response.data?.data || null;
    } catch (apiError) {
      const code = apiError.response?.data?.error?.code;
      if (code === "SLOT_UNAVAILABLE") {
        toast.error(
          "Selected slot is unavailable. Please choose another time.",
        );
        return;
      }

      const message = getApiErrorMessage(
        apiError,
        "Unable to save reservation on server. Saved locally.",
      );
      toast.error(message);
    }

    const reservation = backendReservation || {
      _id: `RSV${Date.now().toString().slice(-8)}`,
      createdAt: new Date().toISOString(),
      status: "Confirmed",
      ...form,
    };

    const reservationHistory = getJSON("reservationHistory", []);
    reservationHistory.unshift(reservation);
    setJSON("reservationHistory", reservationHistory);

    setPendingReservation(reservation);
    setShowPaymentInfo(true);
  };

  const openReservationPaymentOptions = () => {
    if (!pendingReservation) return;

    setShowPaymentInfo(false);
    navigate("/reservation/payment-options", {
      state: {
        reservation: pendingReservation,
        amount: RESERVATION_FEE,
      },
    });
  };

  const selectedRestaurant =
    restaurants.find((item) => item.id === form.restaurantId) ||
    defaultRestaurant;

  return (
    <div className="app-page-bg">
      <Navbar />
      <main className="app-page-main">
        <section className="app-surface-card p-6 sm:p-8">
          <div className="grid gap-5 lg:grid-cols-[1fr_260px] lg:items-center">
            <div>
              <p className="app-kicker">Dining</p>
              <h1 className="app-title">Reservation</h1>
              <p className="app-subtitle">
                Book in minutes with our guided multi-step flow.
              </p>
            </div>
            <div className="max-w-[240px] lg:justify-self-end">
              <StorysetIllustration
                src={storysetIllustrations.reservationFlow.src}
                alt="Reservation flow illustration"
                sourcePage={storysetIllustrations.reservationFlow.sourcePage}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-8">
            {reservationSuccess ? (
              <div className="mb-5 rounded-2xl border border-green-200 bg-green-50 p-4 text-green-900">
                <p className="inline-flex items-center gap-2 text-sm font-semibold">
                  <CheckCircle2 size={16} /> Reservation Success
                </p>
                <p className="mt-1 text-sm">
                  Reservation #{reservationSuccess.reservationId} is confirmed
                  for {reservationSuccess.restaurantName} on{" "}
                  {reservationSuccess.date} at {reservationSuccess.time}. Fee
                  paid: ₹{reservationSuccess.amount}.
                </p>
              </div>
            ) : null}

            <div className="lg:hidden mb-5">
              <ol className="flex items-stretch gap-2 overflow-x-auto pb-2">
                {steps.map((item) => {
                  const isActive = step === item.id;
                  const isDone = step > item.id;

                  return (
                    <li key={`mobile-${item.id}`} className="shrink-0">
                      <button
                        type="button"
                        onClick={() => setStep(item.id)}
                        className={`min-w-[150px] rounded-xl border px-3 py-2 text-left transition ${
                          isActive
                            ? "border-red-300 bg-red-50"
                            : "border-stone-200 bg-white"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`h-6 w-6 rounded-full grid place-items-center text-xs font-bold ${
                              isDone
                                ? "bg-green-100 text-green-700"
                                : isActive
                                  ? "bg-red-600 text-white"
                                  : "bg-stone-200 text-stone-700"
                            }`}
                          >
                            {isDone ? <CheckCircle2 size={12} /> : item.id}
                          </span>
                          <p className="text-sm font-semibold text-stone-900">
                            {item.title}
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="grid lg:grid-cols-[280px_1fr] gap-6">
              <aside className="hidden lg:block rounded-2xl border border-black/10 bg-stone-50 p-4 sm:p-5 h-fit">
                <ol className="space-y-3">
                  {steps.map((item, index) => {
                    const isActive = step === item.id;
                    const isDone = step > item.id;

                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => setStep(item.id)}
                          className={`w-full text-left rounded-xl p-3 transition ${
                            isActive
                              ? "bg-white border border-red-200 shadow-sm"
                              : "hover:bg-white/70"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={`mt-0.5 h-7 w-7 rounded-full grid place-items-center text-xs font-bold ${
                                isDone
                                  ? "bg-green-100 text-green-700"
                                  : isActive
                                    ? "bg-red-600 text-white"
                                    : "bg-stone-200 text-stone-700"
                              }`}
                            >
                              {isDone ? <CheckCircle2 size={14} /> : item.id}
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-stone-900">
                                {item.title}
                              </p>
                              <p className="text-xs text-stone-500 mt-0.5">
                                {item.subtitle}
                              </p>
                            </div>
                          </div>
                        </button>

                        {index < steps.length - 1 && (
                          <div className="ml-6 mt-1 h-4 w-px bg-stone-300" />
                        )}
                      </li>
                    );
                  })}
                </ol>
              </aside>

              <div className="rounded-2xl border border-black/10 p-5 sm:p-6">
                {step === 1 && (
                  <div className="space-y-4">
                    <div>
                      <h2 className="text-2xl font-bold text-stone-900">
                        Select Restaurant
                      </h2>
                      <p className="text-stone-600 text-sm mt-1">
                        Choose where you want to dine before continuing.
                      </p>
                    </div>

                    <div className="grid gap-3">
                      {restaurants.map((restaurant) => {
                        const isSelected = form.restaurantId === restaurant.id;

                        return (
                          <button
                            key={restaurant.id}
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({
                                ...prev,
                                restaurantId: restaurant.id,
                                restaurantName: restaurant.name,
                              }))
                            }
                            className={`rounded-xl border p-4 text-left transition ${
                              isSelected
                                ? "border-red-400 bg-red-50"
                                : "border-stone-200 bg-white hover:border-stone-300"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-3">
                              <div>
                                <p className="text-base font-semibold text-stone-900 inline-flex items-center gap-2">
                                  <Building2 size={16} /> {restaurant.name}
                                </p>
                                <p className="mt-1 text-sm text-stone-600 inline-flex items-center gap-1.5">
                                  <MapPin size={14} /> {restaurant.area}
                                </p>
                                <p className="mt-1 text-xs text-stone-500">
                                  {restaurant.address}
                                </p>
                              </div>
                              <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700">
                                {restaurant.waitTime}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <h2 className="text-2xl font-bold text-stone-900">
                        Guest Details
                      </h2>
                      <p className="text-stone-600 text-sm mt-1">
                        Tell us who will be visiting.
                      </p>
                    </div>
                    <Field
                      label="Full Name"
                      value={form.name}
                      onChange={(v) => setForm((p) => ({ ...p, name: v }))}
                      icon={User}
                    />
                    <Field
                      label="Phone"
                      value={form.phone}
                      onChange={(v) =>
                        setForm((p) => ({
                          ...p,
                          phone: normalizePhoneInput(v),
                        }))
                      }
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                    />
                    <div className="sm:col-span-2">
                      <Field
                        label="Email"
                        value={form.email}
                        onChange={(v) => setForm((p) => ({ ...p, email: v }))}
                        type="email"
                      />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <h2 className="text-2xl font-bold text-stone-900">
                        Schedule
                      </h2>
                      <p className="text-stone-600 text-sm mt-1">
                        Choose your preferred slot.
                      </p>
                    </div>
                    <Field
                      label="Date"
                      value={form.date}
                      onChange={(v) => setForm((p) => ({ ...p, date: v }))}
                      type="date"
                      icon={CalendarDays}
                    />
                    <Field
                      label="Time"
                      value={form.time}
                      onChange={(v) => setForm((p) => ({ ...p, time: v }))}
                      type="time"
                      icon={Clock3}
                    />
                    <Field
                      label="Guests"
                      value={form.guests}
                      onChange={(v) => setForm((p) => ({ ...p, guests: v }))}
                      type="number"
                      min="1"
                      icon={Users}
                    />
                    <label className="block">
                      <span className="block text-sm font-medium text-stone-700 mb-1">
                        Occasion
                      </span>
                      <select
                        value={form.occasion}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, occasion: e.target.value }))
                        }
                        className="w-full rounded-xl border border-stone-300 px-3 py-2 outline-none focus:border-red-400 bg-white"
                      >
                        <option>Casual Dining</option>
                        <option>Birthday</option>
                        <option>Anniversary</option>
                        <option>Business Meal</option>
                        <option>Family Gathering</option>
                      </select>
                    </label>
                  </div>
                )}

                {step === 4 && (
                  <div>
                    <h2 className="text-2xl font-bold text-stone-900">
                      Preferences
                    </h2>
                    <p className="text-stone-600 text-sm mt-1">
                      Share any special requests with us.
                    </p>
                    <div className="mt-4">
                      <label className="block text-sm font-medium text-stone-700 mb-1">
                        Notes
                      </label>
                      <textarea
                        value={form.notes}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, notes: e.target.value }))
                        }
                        rows={7}
                        className="w-full rounded-xl border border-stone-300 px-3 py-2 outline-none focus:border-red-400"
                        placeholder="Window seat, child chair, no onion/garlic, celebration setup, etc."
                      />
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div>
                    <h2 className="text-2xl font-bold text-stone-900">
                      Review Booking
                    </h2>
                    <p className="text-stone-600 text-sm mt-1">
                      Confirm the details below before submission.
                    </p>

                    <div className="mt-5 grid sm:grid-cols-2 gap-3 text-sm">
                      <ReviewItem
                        label="Restaurant"
                        value={`${selectedRestaurant.name} (${selectedRestaurant.area})`}
                      />
                      <ReviewItem label="Name" value={form.name || "-"} />
                      <ReviewItem label="Phone" value={form.phone || "-"} />
                      <ReviewItem label="Email" value={form.email || "-"} />
                      <ReviewItem label="Guests" value={form.guests || "-"} />
                      <ReviewItem label="Date" value={form.date || "-"} />
                      <ReviewItem label="Time" value={form.time || "-"} />
                      <ReviewItem
                        label="Occasion"
                        value={form.occasion || "-"}
                      />
                      <ReviewItem
                        label="Notes"
                        value={form.notes || "No special requests"}
                      />
                    </div>
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={prevStep}
                    disabled={step === 1}
                    className="inline-flex items-center gap-1 rounded-xl border border-stone-300 px-4 py-2 text-stone-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-stone-100"
                  >
                    <ChevronLeft size={16} /> Back
                  </button>

                  {step < 5 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="inline-flex items-center gap-1 rounded-xl bg-red-600 px-5 py-2.5 text-white font-semibold hover:bg-red-700"
                    >
                      Next <ChevronRight size={16} />
                    </button>
                  ) : (
                    <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-white font-semibold hover:bg-red-700">
                      <Users size={16} /> Confirm Reservation
                    </button>
                  )}
                </div>
              </div>
            </div>

            {showPaymentInfo && pendingReservation ? (
              <div className="fixed inset-0 z-50 grid place-items-center bg-black/45 p-4">
                <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl">
                  <h3 className="text-xl font-bold text-stone-900">
                    Reservation Payment Info
                  </h3>
                  <p className="mt-1 text-sm text-stone-600">
                    Pay a small table reservation fee to confirm your slot.
                  </p>

                  <div className="mt-4 space-y-2 rounded-xl border border-stone-200 bg-stone-50 p-4 text-sm">
                    <p className="text-stone-700">
                      <span className="font-semibold text-stone-900">
                        Restaurant:
                      </span>{" "}
                      {pendingReservation.restaurantName ||
                        selectedRestaurant.name}
                    </p>
                    <p className="text-stone-700">
                      <span className="font-semibold text-stone-900">
                        Date & Time:
                      </span>{" "}
                      {pendingReservation.date} at {pendingReservation.time}
                    </p>
                    <p className="inline-flex items-center gap-2 text-base font-bold text-stone-900">
                      <BadgeIndianRupee size={16} /> Table Reservation Fee: ₹
                      {RESERVATION_FEE}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowPaymentInfo(false)}
                      className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
                    >
                      Later
                    </button>
                    <button
                      type="button"
                      onClick={openReservationPaymentOptions}
                      className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                    >
                      Pay ₹{RESERVATION_FEE} & Confirm
                    </button>
                  </div>
                </div>
              </div>
            ) : null}
          </form>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  min,
  icon: Icon,
  inputMode,
  maxLength,
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-stone-700 mb-1">
        {label}
      </span>
      <div className="flex items-center gap-2 rounded-xl border border-stone-300 px-3 py-2 focus-within:border-red-400">
        {Icon ? <Icon size={16} className="text-stone-500" /> : null}
        <input
          type={type}
          min={min}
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

function ReviewItem({ label, value }) {
  return (
    <div className="rounded-xl border border-stone-200 bg-stone-50 p-3">
      <p className="text-xs uppercase tracking-wide text-stone-500">{label}</p>
      <p className="mt-1 text-stone-900 font-medium break-words">{value}</p>
    </div>
  );
}

export default Reservation;

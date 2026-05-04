import { createElement, useState } from "react";
import {
  ExternalLink,
  Facebook,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitter,
} from "lucide-react";
import { Toaster, toast } from "react-hot-toast";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import { isNonEmpty, isValidEmail } from "../utils/validators";
import axios from "../utils/axios";
import { getApiErrorMessage } from "../utils/apiError";

const restaurantInfo = {
  name: "Delicial",
  address: "123 Culinary Avenue, New York, NY 10001",
  phone: "+1 (555) 123-4567",
  email: "hello@delicial.com",
  instagram: "https://instagram.com/delicial",
  facebook: "https://facebook.com/delicial",
  twitter: "https://twitter.com/delicial",
  hours: {
    monday_thursday: "11:30 AM - 10:00 PM",
    friday_saturday: "11:30 AM - 11:00 PM",
    sunday: "10:00 AM - 9:00 PM (Brunch)",
  },
};

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!isNonEmpty(formData.name)) newErrors.name = "Name is required";
    if (!isNonEmpty(formData.email)) {
      newErrors.email = "Email is required";
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error("Please fix the errors before submitting");
      return;
    }

    setIsSubmitting(true);

    try {
      await axios.post("/contact", formData);
      toast.success(
        "Message sent successfully! We'll respond within 24 hours.",
      );
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
      setErrors({});
    } catch (error) {
      toast.error(
        getApiErrorMessage(error, "Something went wrong. Please try again."),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.18),_transparent_30%),linear-gradient(180deg,_#fffaf2_0%,_#faf7f2_42%,_#f7f2ea_100%)]">
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#1c1917",
            color: "#fff",
          },
          success: {
            duration: 4000,
            iconTheme: {
              primary: "#10b981",
              secondary: "#fff",
            },
          },
        }}
      />
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <section className="mb-12 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-amber-700">
            Get In Touch
          </p>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-stone-950 sm:text-5xl md:text-6xl">
            Reservations, events, or just hello.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-stone-600 sm:text-lg">
            Reach out for reservations, private dining, or special requests.
            We’ll get back to you within 24 hours.
          </p>
        </section>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <section className="space-y-6">
            <InfoCard>
              <div className="flex items-start gap-4">
                <IconBubble icon={MapPin} />
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-semibold text-stone-950">
                    Location
                  </h2>
                  <p className="mt-2 text-stone-600">
                    {restaurantInfo.address}
                  </p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(restaurantInfo.address)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-amber-700 transition-colors hover:text-amber-800"
                  >
                    Get Directions <ExternalLink size={14} />
                  </a>
                </div>
              </div>
              <div className="mt-6 overflow-hidden rounded-3xl border border-stone-200 bg-stone-100">
                <div className="flex h-52 items-center justify-center bg-[linear-gradient(135deg,_rgba(120,53,15,0.12),_rgba(251,191,36,0.2))] px-6 text-center">
                  <div>
                    <MapPin className="mx-auto mb-3 text-amber-700" size={28} />
                    <p className="text-sm font-medium text-stone-700">
                      Map preview placeholder
                    </p>
                    <p className="mt-1 text-xs text-stone-500">
                      Connect a maps API key to show the live location map.
                    </p>
                  </div>
                </div>
              </div>
            </InfoCard>

            <InfoCard>
              <div className="space-y-5">
                <ContactRow
                  icon={Phone}
                  label="Phone"
                  value={restaurantInfo.phone}
                  href={`tel:${restaurantInfo.phone}`}
                />
                <ContactRow
                  icon={Mail}
                  label="Email"
                  value={restaurantInfo.email}
                  href={`mailto:${restaurantInfo.email}`}
                />
                <div className="pt-3">
                  <p className="mb-3 text-sm font-medium text-stone-500">
                    Follow Us
                  </p>
                  <div className="flex gap-3">
                    <SocialIcon
                      href={restaurantInfo.instagram}
                      icon={Instagram}
                      label="Instagram"
                    />
                    <SocialIcon
                      href={restaurantInfo.facebook}
                      icon={Facebook}
                      label="Facebook"
                    />
                    <SocialIcon
                      href={restaurantInfo.twitter}
                      icon={Twitter}
                      label="Twitter"
                    />
                  </div>
                </div>
              </div>
            </InfoCard>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              <span className="font-semibold">
                Private Events & Large Parties (8+ guests)
              </span>
              <p className="mt-1 text-amber-800">
                Please mention your event details in the message below.
              </p>
            </div>
          </section>

          <section>
            <div className="rounded-[32px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur-sm sm:p-8">
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-700">
                  Contact Form
                </p>
                <h2 className="mt-3 text-2xl font-black text-stone-950 sm:text-3xl">
                  Send us a message
                </h2>
                <p className="mt-2 text-sm text-stone-500">
                  Use this form for questions, feedback, or general inquiries.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    error={errors.name}
                  />
                  <Field
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    error={errors.email}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-9999"
                  />
                  <div />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-stone-700">
                    Message / Special Requests
                  </label>
                  <textarea
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Dietary restrictions, occasion, menu questions, or anything else..."
                    className="w-full rounded-3xl border border-stone-200 bg-white px-4 py-3 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-600 to-orange-600 px-5 font-semibold text-white shadow-lg shadow-amber-500/20 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-stone-400">
                  We respect your privacy. Your information is never shared.
                </p>
              </form>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function InfoCard({ children }) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-white/70 bg-white/85 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)] backdrop-blur-sm">
      {children}
    </div>
  );
}

function IconBubble({ icon: Icon }) {
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
      {createElement(Icon, { size: 20 })}
    </div>
  );
}

function ContactRow({ icon: Icon, label, value, href }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
        {createElement(Icon, { size: 18 })}
      </div>
      <div>
        <p className="text-xs font-medium text-stone-500">{label}</p>
        <a
          href={href}
          className="font-semibold text-stone-950 transition hover:text-amber-700"
        >
          {value}
        </a>
      </div>
    </div>
  );
}

function Field({ label, error, ...props }) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-stone-700">
        {label}
      </label>
      <input
        {...props}
        className={`h-12 w-full rounded-2xl border bg-white px-4 text-stone-900 outline-none transition placeholder:text-stone-400 focus:ring-4 focus:ring-amber-100 ${
          error
            ? "border-rose-300 focus:border-rose-400"
            : "border-stone-200 focus:border-amber-400"
        }`}
      />
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

function SocialIcon({ href, icon: Icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-2xl border border-stone-200 bg-white text-stone-600 transition hover:-translate-y-0.5 hover:border-amber-200 hover:bg-amber-50 hover:text-amber-700"
    >
      {createElement(Icon, { size: 18 })}
    </a>
  );
}

export default Contact;

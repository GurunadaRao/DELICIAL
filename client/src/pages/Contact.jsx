import { useState } from "react";
import { Mail, MapPin, PhoneCall, Send } from "lucide-react";
import { toast } from "react-hot-toast";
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

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (key, value) => {
    if (key === "phone") {
      setForm((prev) => ({ ...prev, phone: normalizePhoneInput(value) }));
      return;
    }

    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !isNonEmpty(form.name) ||
      !isNonEmpty(form.email) ||
      !isNonEmpty(form.subject) ||
      !isNonEmpty(form.message)
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    if (!isValidEmail(form.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (form.phone && !isValidPhone10(form.phone)) {
      toast.error("Phone number must be exactly 10 digits");
      return;
    }

    let backendSubmission = null;
    try {
      const response = await axios.post("/contact", form);
      backendSubmission = response.data?.data || null;
    } catch (error) {
      const message = getApiErrorMessage(
        error,
        "Unable to save support request on server. Saved locally.",
      );
      toast.error(message);
    }

    const supportSubmission = {
      _id: `SUP${Date.now().toString().slice(-8)}`,
      createdAt: new Date().toISOString(),
      status: "Open",
      ...form,
      ...(backendSubmission
        ? {
            _id: backendSubmission._id,
            createdAt: backendSubmission.createdAt,
            status: backendSubmission.status,
          }
        : {}),
    };

    const supportRequests = getJSON("supportRequests", []);
    supportRequests.unshift(supportSubmission);
    setJSON("supportRequests", supportRequests);

    toast.success("Message submitted. We will contact you soon.");
    setForm({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="app-page-bg">
      <Navbar />
      <main className="app-page-main">
        <section className="app-surface-card p-6 sm:p-8">
          <p className="app-kicker">Get In Touch</p>
          <h1 className="app-title">Contact Us</h1>
          <p className="app-subtitle">
            We are here to help with bookings, menu questions, and support.
          </p>

          <div className="mt-6 grid lg:grid-cols-2 gap-6">
            <div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
                <Card icon={PhoneCall} title="Call" value="+1 (234) 567-890" />
                <Card icon={Mail} title="Email" value="support@delicial.com" />
                <Card
                  icon={MapPin}
                  title="Visit"
                  value="Downtown Food Street, City Center"
                />
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-black/10 bg-stone-50 p-4 sm:p-5"
            >
              <h2 className="text-xl font-bold text-stone-900">
                Send Us A Message
              </h2>
              <p className="text-sm text-stone-600 mt-1">
                Fill this form and our team will get back to you.
              </p>

              <div className="mt-4 grid sm:grid-cols-2 gap-3">
                <Field
                  label="Name"
                  value={form.name}
                  onChange={(v) => handleChange("name", v)}
                  placeholder="Your name"
                  required
                />
                <Field
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={(v) => handleChange("email", v)}
                  placeholder="you@example.com"
                  required
                />
                <Field
                  label="Phone"
                  type="tel"
                  value={form.phone}
                  onChange={(v) => handleChange("phone", v)}
                  placeholder="Optional"
                  inputMode="numeric"
                  maxLength={10}
                />
                <Field
                  label="Subject"
                  value={form.subject}
                  onChange={(v) => handleChange("subject", v)}
                  placeholder="How can we help?"
                  required
                />
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-stone-700 mb-1">
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    rows={5}
                    className="w-full rounded-xl border border-stone-300 px-3 py-2 outline-none focus:border-red-400"
                    placeholder="Write your message"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-white font-semibold hover:bg-red-700"
              >
                <Send size={15} /> Submit
              </button>
            </form>
          </div>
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
  placeholder,
  required = false,
  inputMode,
  maxLength,
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-stone-700 mb-1">
        {label} {required ? <span className="text-red-600">*</span> : null}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        inputMode={inputMode}
        maxLength={maxLength}
        className="w-full rounded-xl border border-stone-300 px-3 py-2 outline-none focus:border-red-400"
      />
    </label>
  );
}

function Card({ icon: Icon, title, value }) {
  return (
    <article className="rounded-2xl border border-black/10 bg-stone-50 p-4">
      <div className="inline-flex rounded-lg bg-red-50 p-2 text-red-600">
        <Icon size={18} />
      </div>
      <h3 className="mt-3 font-semibold text-stone-900">{title}</h3>
      <p className="mt-1 text-sm text-stone-600">{value}</p>
    </article>
  );
}

export default Contact;

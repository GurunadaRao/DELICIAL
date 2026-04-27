import { useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  PhoneCall,
  MessageSquare,
  Clock,
} from "lucide-react";
import { toast } from "react-hot-toast";
import { motion } from "framer-motion";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import Button from "../components/ui/Button";
import TextField from "../components/ui/TextField";
import TextArea from "../components/ui/TextArea";
import Card from "../components/ui/Card";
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

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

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

    setIsSubmitting(true);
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
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-surface-container">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 pt-32 pb-12">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Header & Info Section */}
          <div className="lg:col-span-5 space-y-8">
            <header>
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-primary font-bold tracking-widest text-sm uppercase"
              >
                Get In Touch
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl font-black text-on-surface mt-2 leading-tight"
              >
                Let's start a <span className="text-primary">conversation</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-on-surface-variant mt-4 text-lg max-w-md"
              >
                Whether you have a question about our menu, need help with a
                booking, or just want to say hi, we're here for you.
              </motion.p>
            </header>

            <div className="grid gap-4">
              <ContactInfoCard
                icon={PhoneCall}
                title="Call Us"
                value="+1 (234) 567-890"
                subtitle="Available 10 AM - 11 PM"
              />
              <ContactInfoCard
                icon={Mail}
                title="Email Us"
                value="support@delicial.com"
                subtitle="We usually reply within 2 hours"
              />
              <ContactInfoCard
                icon={MapPin}
                title="Visit Us"
                value="Downtown Food Street, City Center"
                subtitle="Open every day for lunch & dinner"
              />
            </div>
          </div>

          {/* Form Section */}
          <div className="lg:col-span-7">
            <Card variant="elevated" className="p-8 md:p-10 !rounded-[32px]">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <TextField
                    label="Full Name"
                    icon={MessageSquare}
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    required
                  />
                  <TextField
                    label="Email Address"
                    type="email"
                    icon={Mail}
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <TextField
                    label="Phone Number"
                    type="tel"
                    icon={Phone}
                    value={form.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    maxLength={10}
                  />
                  <TextField
                    label="Subject"
                    icon={Send}
                    value={form.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    required
                  />
                </div>

                <TextArea
                  label="Your Message"
                  value={form.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  required
                />

                <div className="pt-4">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full md:w-auto px-12"
                    disabled={isSubmitting}
                    iconPrefix={Send}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </div>
              </form>
            </Card>

            <div className="mt-8 flex items-center gap-6 justify-center lg:justify-start px-4 text-on-surface-variant">
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span className="text-sm">Average response: 2h</span>
              </div>
              <div className="w-1 h-1 bg-outline-variant rounded-full"></div>
              <div className="flex items-center gap-2">
                <MessageSquare size={16} />
                <span className="text-sm">24/7 AI Chat available</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function ContactInfoCard({ icon: Icon, title, value, subtitle }) {
  void Icon;

  return (
    <motion.div whileHover={{ scale: 1.02 }} className="group">
      <Card
        variant="filled"
        className="flex items-center gap-6 p-6 !rounded-[24px] border border-transparent hover:border-primary/20 transition-all"
      >
        <div className="w-14 h-14 rounded-[18px] bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
          <Icon size={24} />
        </div>
        <div>
          <h3 className="text-on-surface-variant text-sm font-medium">
            {title}
          </h3>
          <p className="text-on-surface text-lg font-bold">{value}</p>
          <p className="text-on-surface-variant text-xs mt-0.5">{subtitle}</p>
        </div>
      </Card>
    </motion.div>
  );
}

export default Contact;

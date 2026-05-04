import { useEffect, useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  Mail,
  Lock,
  User,
  ShieldCheck,
  ChevronLeft,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import { signInWithPopup } from "firebase/auth";
import axios from "../utils/axios";
import { getApiErrorMessage } from "../utils/apiError";
import { setAuth } from "../utils/auth";
import { firebaseAuth, googleAuthProvider } from "../utils/firebaseClient";
import { syncGoogleUserToFirestore } from "../utils/firebaseUserSync";
import Button from "../components/ui/Button";
import TextField from "../components/ui/TextField";
import Card from "../components/ui/Card";

void motion;

const carouselImages = [
  {
    url: "https://popmenucloud.com/cdn-cgi/image/width%3D1200%2Cheight%3D1200%2Cfit%3Dscale-down%2Cformat%3Dauto%2Cquality%3D60/pwxhmyfv/ff08ff76-82fc-4acd-b225-d03fb6b82b1f.jpg",
    title: "Culinary Artistry",
    desc: "Join the community of fine dining enthusiasts.",
  },
  {
    url: "https://www.budgetbytes.com/wp-content/uploads/2024/06/Grilled-Salmon-Overhead.jpg",
    title: "Personalized Picks",
    desc: "Get recommendations based on your unique palate.",
  },
  {
    url: "https://cdn.loveandlemons.com/wp-content/uploads/2020/06/IMG_25456.jpg",
    title: "Effortless Booking",
    desc: "Reserve your favorite table in seconds.",
  },
];

function Signup() {
  const navigate = useNavigate();
  const [currentImage, setCurrentImage] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await axios.post("/auth/signup", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      const payload = response.data?.data;
      if (!payload?.accessToken || !payload?.user) {
        throw new Error("Invalid signup response");
      }

      toast.success("Welcome aboard!");
      setAuth(payload.accessToken, payload.user, payload.refreshToken || null);
      navigate("/");
    } catch (err) {
      const message = getApiErrorMessage(err, "Signup failed");
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignup = async () => {
    setIsGoogleLoading(true);
    try {
      const result = await signInWithPopup(firebaseAuth, googleAuthProvider);
      const user = result.user;
      const idToken = await user.getIdToken();

      await syncGoogleUserToFirestore(user);
      const response = await axios.post("/auth/google", { idToken });
      const payload = response.data?.data;

      if (payload?.accessToken && payload?.user) {
        setAuth(
          payload.accessToken,
          payload.user,
          payload.refreshToken || null,
        );
      }

      toast.success("Google signup successful!");
      navigate("/");
    } catch (error) {
      console.error("Google signup failed:", error);
      toast.error("Google connection failed");
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-container flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-stretch">
        {/* Left Side: Form */}
        <div className="order-2 flex h-full flex-col justify-center lg:order-1">
          <Card
            variant="elevated"
            className="h-full p-8 md:p-12 !rounded-[48px] shadow-2xl bg-surface border border-outline-variant"
          >
            <header className="mb-8">
              <h2 className="text-4xl font-black text-on-surface tracking-tight">
                Create Account
              </h2>
              <p className="text-on-surface-variant mt-2">
                Join Delicial for an exclusive dining journey.
              </p>
            </header>

            <form onSubmit={handleSubmit} className="space-y-4">
              <TextField
                label="Full Name"
                name="name"
                icon={User}
                value={formData.name}
                onChange={handleChange}
                required
              />
              <TextField
                label="Email Address"
                name="email"
                type="email"
                icon={Mail}
                value={formData.email}
                onChange={handleChange}
                required
              />
              <div className="grid md:grid-cols-2 gap-4">
                <TextField
                  label="Password"
                  name="password"
                  type="password"
                  icon={Lock}
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <TextField
                  label="Confirm Password"
                  name="confirmPassword"
                  type="password"
                  icon={ShieldCheck}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="p-4 bg-surface-container rounded-2xl border border-outline-variant">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    className="mt-1 w-4 h-4 rounded border-outline text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-on-surface-variant leading-relaxed">
                    I agree to the{" "}
                    <span className="text-primary font-bold">
                      Terms of Service
                    </span>{" "}
                    and{" "}
                    <span className="text-primary font-bold">
                      Privacy Policy
                    </span>
                    .
                  </span>
                </label>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-14 !rounded-2xl text-lg mt-2"
                iconSuffix={ArrowRight}
              >
                {isSubmitting ? "Creating Account..." : "Join Now"}
              </Button>
            </form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-outline-variant"></div>
              </div>
              <div className="relative flex justify-center text-[10px] uppercase tracking-[0.2em] font-black">
                <span className="bg-surface px-4 text-on-surface-variant">
                  Social Authentication
                </span>
              </div>
            </div>

            <Button
              type="button"
              variant="outlined"
              onClick={handleGoogleSignup}
              disabled={isGoogleLoading}
              className="w-full h-14 !rounded-2xl border-2 hover:bg-surface-container transition-all"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                className="w-5 h-5 mr-3"
                alt="Google"
              />
              {isGoogleLoading ? "Connecting..." : "Continue with Google"}
            </Button>

            <footer className="mt-8 text-center">
              <p className="text-on-surface-variant font-medium">
                Already part of the family?{" "}
                <RouterLink
                  to="/login"
                  className="text-primary font-black hover:underline inline-flex items-center gap-1"
                >
                  <ChevronLeft size={16} /> Sign In
                </RouterLink>
              </p>
            </footer>
          </Card>
        </div>

        {/* Right Side: Visual Experience */}
        <div className="order-1 hidden h-full lg:flex flex-col justify-between p-8 bg-on-surface text-surface rounded-[48px] relative overflow-hidden shadow-2xl lg:order-2">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -ml-48 -mt-48" />

          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-surface/10 rounded-full border border-surface/10 text-primary font-bold text-xs tracking-widest uppercase">
              <Sparkles size={16} />
              New Member
            </div>
            <h1 className="text-5xl font-black tracking-tighter leading-[1.1]">
              The Kitchen <br />
              <span className="text-primary">Is Always Open</span>
            </h1>
            <p className="text-surface-variant/70 text-lg max-w-sm">
              Discover a world of flavors tailored just for you.
            </p>
          </div>

          <div className="relative z-10 mt-12 flex-1 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentImage}
                initial={{ opacity: 0, scale: 0.95, x: -20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 1.05, x: 20 }}
                className="space-y-6"
              >
                <div className="aspect-[4/3] rounded-[32px] overflow-hidden border-4 border-surface/10 shadow-2xl">
                  <img
                    src={carouselImages[currentImage].url}
                    alt={carouselImages[currentImage].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">
                    {carouselImages[currentImage].title}
                  </h3>
                  <p className="text-surface-variant/60">
                    {carouselImages[currentImage].desc}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative z-10 pt-8 flex gap-2 justify-end">
            {carouselImages.map((_, idx) => (
              <div
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-500 ${currentImage === idx ? "w-8 bg-primary" : "w-2 bg-surface/20"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;

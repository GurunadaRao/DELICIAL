import { useEffect, useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { toast } from "react-hot-toast";
import { signInWithPopup } from "firebase/auth";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Sparkles,
  Mail,
  Lock,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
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
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC_HNtzab6ojgN54e2XDDJ31nBF6n84Iulpg&s",
    title: "Signature Classics",
    desc: "Experience the timeless flavors of Delicial.",
  },
  {
    url: "https://popmenucloud.com/cdn-cgi/image/width%3D1200%2Cheight%3D1200%2Cfit%3Dscale-down%2Cformat%3Dauto%2Cquality%3D60/pwxhmyfv/ff08ff76-82fc-4acd-b225-d03fb6b82b1f.jpg",
    title: "Modern Plating",
    desc: "Where art meets culinary precision.",
  },
  {
    url: "https://www.budgetbytes.com/wp-content/uploads/2024/06/Grilled-Salmon-Overhead.jpg",
    title: "Fresh Sourcing",
    desc: "Farm to table, every single day.",
  },
];

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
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
    setIsSubmitting(true);

    try {
      const response = await axios.post("/auth/login", formData);
      const payload = response.data?.data;

      if (!payload?.accessToken || !payload?.user) {
        throw new Error("Invalid login response");
      }

      setAuth(payload.accessToken, payload.user, payload.refreshToken || null);
      toast.success("Login successful!");
      navigate("/");
    } catch (error) {
      const message = getApiErrorMessage(error, "Login failed");
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    try {
      const result = await signInWithPopup(firebaseAuth, googleAuthProvider);
      const user = result.user;
      const idToken = await user.getIdToken();

      const response = await axios.post("/auth/google", { idToken });
      const payload = response.data?.data;

      if (!payload?.accessToken || !payload?.user) {
        throw new Error("Invalid Google login response");
      }

      setAuth(payload.accessToken, payload.user, payload.refreshToken || null);
      try {
        await syncGoogleUserToFirestore(user);
      } catch {
        // Ignore profile sync failures; auth already succeeded.
      }

      toast.success("Welcome to Delicial!");
      navigate("/");
    } catch (error) {
      console.error("Google login failed:", error);
      const message = getApiErrorMessage(error, "Google login failed");
      toast.error(message);
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-container flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-stretch">
        {/* Left Side: Visual Experience */}
        <div className="hidden h-full lg:flex flex-col justify-between p-8 bg-on-surface text-surface rounded-[48px] relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -mr-48 -mt-48" />

          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-surface/10 rounded-full border border-surface/10 text-primary font-bold text-xs tracking-widest uppercase">
              <Sparkles size={16} />
              Welcome Back
            </div>
            <h1 className="text-5xl font-black tracking-tighter leading-[1.1]">
              Elevate Your <br />
              <span className="text-primary">Dining Experience</span>
            </h1>
            <p className="text-surface-variant/70 text-lg max-w-sm">
              One tap away from the most exquisite flavors in the city.
            </p>
          </div>

          <div className="relative z-10 mt-12 flex-1 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentImage}
                initial={{ opacity: 0, scale: 0.95, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 1.05, x: -20 }}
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

          <div className="relative z-10 pt-8 flex gap-2">
            {carouselImages.map((_, idx) => (
              <div
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-500 ${currentImage === idx ? "w-8 bg-primary" : "w-2 bg-surface/20"}`}
              />
            ))}
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="flex h-full flex-col justify-center">
          <Card
            variant="elevated"
            className="h-full p-8 md:p-12 !rounded-[48px] shadow-2xl bg-surface border border-outline-variant"
          >
            <header className="mb-10">
              <h2 className="text-4xl font-black text-on-surface tracking-tight">
                Login
              </h2>
              <p className="text-on-surface-variant mt-2">
                Access your personalized Delicial dashboard.
              </p>
            </header>

            <form onSubmit={handleSubmit} className="space-y-5">
              <TextField
                label="Email Address"
                name="email"
                type="email"
                icon={Mail}
                value={formData.email}
                onChange={handleChange}
                required
              />

              <div className="relative">
                <TextField
                  label="Password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  icon={Lock}
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-6 top-[28px] text-on-surface-variant hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  className="text-sm font-bold text-primary hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-14 !rounded-2xl text-lg"
                iconSuffix={ArrowRight}
              >
                {isSubmitting ? "Authenticating..." : "Sign In"}
              </Button>
            </form>

            <div className="relative my-10">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-outline-variant"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold">
                <span className="bg-surface px-4 text-on-surface-variant">
                  Secure Identity Provider
                </span>
              </div>
            </div>

            <Button
              type="button"
              variant="outlined"
              onClick={handleGoogleLogin}
              disabled={isGoogleLoading}
              className="w-full h-14 !rounded-2xl border-2 hover:bg-surface-container transition-all"
            >
              <span className="inline-flex items-center justify-center gap-3 whitespace-nowrap">
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  className="h-5 w-5 shrink-0"
                  alt="Google"
                />
                <span>
                  {isGoogleLoading ? "Connecting..." : "Continue with Google"}
                </span>
              </span>
            </Button>

            <footer className="mt-10 text-center">
              <p className="text-on-surface-variant font-medium">
                New to the platform?{" "}
                <RouterLink
                  to="/signup"
                  className="text-primary font-black hover:underline inline-flex items-center gap-1"
                >
                  Create Account <ChevronRight size={16} />
                </RouterLink>
              </p>
            </footer>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Login;

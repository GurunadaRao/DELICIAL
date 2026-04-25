import { useEffect, useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-hot-toast";
import { signInWithPopup } from "firebase/auth";
import { ArrowRight, Sparkles } from "lucide-react";
import axios from "../utils/axios";
import { getApiErrorMessage } from "../utils/apiError";
import { setAuth } from "../utils/auth";
import { firebaseAuth, googleAuthProvider } from "../firebase";
import { syncGoogleUserToFirestore } from "../utils/firebaseUserSync";

const carouselImages = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC_HNtzab6ojgN54e2XDDJ31nBF6n84Iulpg&s",
  "https://popmenucloud.com/cdn-cgi/image/width%3D1200%2Cheight%3D1200%2Cfit%3Dscale-down%2Cformat%3Dauto%2Cquality%3D60/pwxhmyfv/ff08ff76-82fc-4acd-b225-d03fb6b82b1f.jpg",
  "https://www.budgetbytes.com/wp-content/uploads/2024/06/Grilled-Salmon-Overhead.jpg",
  "https://cdn.loveandlemons.com/wp-content/uploads/2020/06/IMG_25456.jpg",
];

function Login() {
  const navigate = useNavigate();
  const [transitioning, setTransitioning] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % carouselImages.length);
    }, 3000);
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
      toast.error(`Login failed: ${message}`);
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

      // Firestore sync is optional and should not block successful auth.
      try {
        await syncGoogleUserToFirestore(user);
      } catch {
        // Ignore Firestore sync errors during login flow.
      }

      toast.success("Google login successful!");
      navigate("/");
    } catch (error) {
      const message = getApiErrorMessage(error, "Google login failed");
      toast.error(message);
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleSignupClick = (e) => {
    e.preventDefault();
    setTransitioning(true);
    setTimeout(() => navigate("/signup"), 350);
  };

  return (
    <div
      className={`min-h-screen grid lg:grid-cols-2 bg-stone-100 transition-all duration-300 ${
        transitioning ? "opacity-0 translate-y-2" : "opacity-100"
      }`}
    >
      <div className="hidden lg:flex relative overflow-hidden p-8">
        <div className="w-full rounded-3xl border border-black/10 bg-stone-900 p-8 text-white flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs font-medium text-amber-200">
              <Sparkles size={14} />
              Welcome Back
            </div>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight">
              Fine dining,
              <br />
              now one tap away.
            </h1>
            <p className="mt-3 text-stone-200 max-w-md">
              Sign in to continue your culinary journey with Delicial.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/20 bg-white/5">
            <img
              src={carouselImages[currentImage]}
              alt="Featured dish"
              className="w-full h-72 object-cover"
            />
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-8 lg:p-12 flex items-center justify-center">
        <div className="w-full max-w-md rounded-3xl border border-black/10 bg-white shadow-xl p-6 sm:p-8">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-stone-900">Login</h2>
            <p className="text-stone-500 mt-1 text-sm">
              Enter your details to access your account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">
                Email
              </label>
              <input
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-stone-900 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 pr-11 text-stone-900 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 text-white py-3 font-semibold hover:bg-red-700 transition"
            >
              {isSubmitting ? "Logging in..." : "Login"}
              <ArrowRight size={16} />
            </button>
          </form>

          <div className="my-4 flex items-center gap-3 text-xs text-stone-400">
            <div className="h-px bg-stone-200 flex-1" />
            OR CONTINUE WITH
            <div className="h-px bg-stone-200 flex-1" />
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isGoogleLoading}
            className="w-full rounded-xl border border-stone-300 bg-white py-3 font-medium text-stone-800 hover:bg-stone-50 transition disabled:opacity-60"
          >
            {isGoogleLoading ? "Connecting Google..." : "Continue with Google"}
          </button>

          <p className="text-center text-sm text-stone-600 mt-6">
            Don&apos;t have an account?{" "}
            <RouterLink
              to="/signup"
              onClick={handleSignupClick}
              className="font-semibold text-red-600 hover:text-red-700"
            >
              Sign up
            </RouterLink>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;

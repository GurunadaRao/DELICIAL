import { useEffect, useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { toast } from "react-hot-toast";
import { signInWithPopup } from "firebase/auth";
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

function Signup() {
  const navigate = useNavigate();
  const [transitioning, setTransitioning] = useState(false);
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
    }, 3000);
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

      toast.success("Signup successful");
      setAuth(payload.accessToken, payload.user, payload.refreshToken || null);
      navigate("/");
    } catch (err) {
      const message = getApiErrorMessage(err, "Signup failed");
      toast.error(`Signup failed: ${message}`);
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

      try {
        const response = await axios.post("/auth/google", { idToken });
        const payload = response.data?.data;

        if (payload?.accessToken && payload?.user) {
          setAuth(
            payload.accessToken,
            payload.user,
            payload.refreshToken || null,
          );
        } else {
          setAuth(idToken, {
            name: user.displayName || "Google User",
            email: user.email,
            authProvider: "google",
          });
        }
      } catch (apiError) {
        if (apiError.response?.status !== 501) {
          throw apiError;
        }

        setAuth(idToken, {
          name: user.displayName || "Google User",
          email: user.email,
          authProvider: "google",
        });
      }

      toast.success("Google signup successful!");
      navigate("/");
    } catch (error) {
      toast.error("Google signup failed");
      console.error(error);
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleLoginClick = (e) => {
    e.preventDefault();
    setTransitioning(true);
    setTimeout(() => navigate("/login"), 350);
  };

  return (
    <div
      className={`min-h-screen grid lg:grid-cols-2 bg-stone-100 transition-all duration-300 ${
        transitioning ? "opacity-0 -translate-y-2" : "opacity-100"
      }`}
    >
      <div className="p-4 sm:p-8 lg:p-12 flex items-center justify-center order-2 lg:order-1">
        <div className="w-full max-w-md rounded-3xl border border-black/10 bg-white shadow-xl p-6 sm:p-8">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-stone-900">
              Create Account
            </h2>
            <p className="text-stone-500 mt-1 text-sm">
              Join Delicial and start exploring premium dishes.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">
                Full Name
              </label>
              <input
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-stone-900 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-400"
              />
            </div>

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
              <input
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="Create password"
                className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-stone-900 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">
                Confirm Password
              </label>
              <input
                name="confirmPassword"
                type="password"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter password"
                className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-stone-900 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-400"
              />
            </div>

            <label className="flex items-start gap-2 text-sm text-stone-600">
              <input type="checkbox" required className="mt-1" />
              <span>I agree to the Terms and Privacy Policy.</span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 text-white py-3 font-semibold hover:bg-red-700 transition"
            >
              {isSubmitting ? "Creating account..." : "Create Account"}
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
            onClick={handleGoogleSignup}
            disabled={isGoogleLoading}
            className="w-full rounded-xl border border-stone-300 bg-white py-3 font-medium text-stone-800 hover:bg-stone-50 transition disabled:opacity-60"
          >
            {isGoogleLoading ? "Connecting Google..." : "Continue with Google"}
          </button>

          <p className="text-center text-sm text-stone-600 mt-6">
            Already have an account?{" "}
            <RouterLink
              to="/login"
              onClick={handleLoginClick}
              className="font-semibold text-red-600 hover:text-red-700"
            >
              Sign in
            </RouterLink>
          </p>
        </div>
      </div>

      <div className="hidden lg:flex relative overflow-hidden p-8 order-1 lg:order-2">
        <div className="w-full rounded-3xl border border-black/10 bg-stone-900 p-8 text-white flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs font-medium text-amber-200">
              <Sparkles size={14} />
              New Here?
            </div>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight">
              Build your
              <br />
              personalized dining flow.
            </h1>
            <p className="mt-3 text-stone-200 max-w-md">
              Save favorites, discover signature picks, and order faster.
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
    </div>
  );
}

export default Signup;

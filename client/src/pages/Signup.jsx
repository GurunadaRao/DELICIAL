import { useEffect, useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { toast } from "react-hot-toast";
import axios from "../utils/axios";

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

    try {
      const response = await axios.post("/auth/signup", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      toast.success("Signup successful");
      localStorage.setItem("token", response.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: response.data.name,
          email: response.data.email,
          _id: response.data._id,
        }),
      );
      navigate("/");
    } catch (err) {
      if (err.response) {
        const message =
          err.response.data?.message || err.response.data || "Signup failed";
        toast.error(`Signup failed: ${message}`);
      } else if (err.request) {
        toast.error("Network error. Please check your connection.");
      } else {
        toast.error("Signup failed. Please try again.");
      }
    }
  };

  const handleLoginClick = (e) => {
    e.preventDefault();
    setTransitioning(true);
    setTimeout(() => navigate("/login"), 350);
  };

  return (
    <div
      className={`min-h-screen grid lg:grid-cols-2 bg-gradient-to-b from-stone-100 via-white to-stone-100 transition-all duration-300 ${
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
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 text-white py-3 font-semibold hover:bg-red-700 transition"
            >
              Create Account
              <ArrowRight size={16} />
            </button>
          </form>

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
        <div className="w-full rounded-3xl border border-black/10 bg-gradient-to-br from-red-950 via-stone-900 to-stone-950 p-8 text-white flex flex-col justify-between">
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

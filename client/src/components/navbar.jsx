import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  CircleUserRound,
  Menu,
  X,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuthStore } from "../store/authStore";
import Button from "./ui/Button";

void motion;

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navTabs = [
    { label: "Home", to: "/" },
    { label: "Menu", to: "/menu" },
    { label: "Checkout", to: "/checkout" },
    // { label: "Reservation", to: "/reservation" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
  ];

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-4 rounded-full sm:px-8 py-4 ${scrolled ? "pt-2" : "pt-6"}`}
    >
      <div
        className={`mx-auto max-w-7xl rounded-2xl border transition-all duration-500 ${
          scrolled
            ? "bg-surface/80 backdrop-blur-2xl border-outline-variant shadow-lg"
            : "bg-surface/40 backdrop-blur-md border-white/20 shadow-sm"
        }`}
      >
        <div className="h-16 px-6 flex items-center justify-between">
          {/* Logo */}
          <NavLink
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center text-on-primary group-hover:rotate-12 transition-transform">
              <UtensilsCrossed size={22} />
            </div>
            <span className="text-xl font-black text-on-surface tracking-tighter">
              Delicial
            </span>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1 p-1 bg-surface-container-low rounded-2xl border border-outline-variant">
            {navTabs.map((tab) => (
              <NavLink
                key={tab.label}
                to={tab.to}
                className={({ isActive }) =>
                  `px-5 py-2 rounded-xl text-sm font-bold transition-all ${
                    isActive
                      ? "bg-primary text-on-primary shadow-md"
                      : "text-on-surface-variant hover:bg-surface-container-high"
                  }`
                }
              >
                {tab.label}
              </NavLink>
            ))}
            <div className="px-5 py-2 rounded-xl text-sm font-bold border border-dashed border-outline-variant text-on-surface-variant/80">
              Reservation Coming Soon
            </div>
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <NavLink
                  to="/profile"
                  className="group flex items-center gap-3 h-11 px-4 rounded-full border border-primary/20 bg-primary/5 text-primary transition-all hover:border-primary hover:bg-primary hover:text-on-primary hover:shadow-lg"
                >
                  <div className="w-8 h-8 rounded-full bg-current/10 flex items-center justify-center transition-colors group-hover:bg-white/20">
                    <CircleUserRound size={18} />
                  </div>
                  <span className="text-sm font-bold tracking-wide">
                    Profile
                  </span>
                </NavLink>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Button
                  variant="text"
                  size="sm"
                  onClick={() => navigate("/login")}
                >
                  Login
                </Button>
                <Button
                  size="sm"
                  className="px-6"
                  onClick={() => navigate("/signup")}
                >
                  Sign Up
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={toggleMenu}
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded-2xl bg-surface-container-high text-on-surface hover:bg-primary/10 transition"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden border-t border-outline-variant overflow-hidden"
            >
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-3">
                  {navTabs.map((tab) => (
                    <NavLink
                      key={tab.label}
                      to={tab.to}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `flex items-center justify-center h-12 rounded-2xl text-sm font-bold border transition-all ${
                          isActive
                            ? "bg-primary border-primary text-on-primary shadow-lg"
                            : "bg-surface border-outline-variant text-on-surface-variant"
                        }`
                      }
                    >
                      {tab.label}
                    </NavLink>
                  ))}
                  <div className="col-span-2 flex items-center justify-center h-12 rounded-2xl text-sm font-bold border border-dashed border-outline-variant text-on-surface-variant/80 bg-surface">
                    Reservation Coming Soon
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-full">
                  {isAuthenticated ? (
                    <>
                      <NavLink
                        to="/profile"
                        onClick={closeMenu}
                        className="flex-1 flex items-center justify-center gap-3 h-14 rounded-full bg-secondary-container text-on-secondary-container font-bold border border-transparent transition-all hover:border-secondary-container/50 hover:shadow-md"
                      >
                        <CircleUserRound size={20} /> Profile
                      </NavLink>
                    </>
                  ) : (
                    <>
                      <Button
                        variant="outlined"
                        className="flex-1 h-14"
                        onClick={() => navigate("/login")}
                      >
                        Login
                      </Button>
                      <Button
                        className="flex-1 h-14"
                        onClick={() => navigate("/signup")}
                      >
                        Sign Up
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

export default Navbar;

import { useState } from "react";
import { NavLink } from "react-router-dom";
import { CircleUserRound, Menu, X } from "lucide-react";
import { useAuthStore } from "../store/authStore";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const navTabs = [
    { label: "Home", to: "/" },
    { label: "Menu", to: "/menu" },
    { label: "Checkout", to: "/Payment" },
    { label: "Reservation", to: "/reservation" },
    { label: "About Us", to: "/about" },
    { label: "Contact Us", to: "/contact" },
  ];

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 mt-2 px-3 sm:px-6">
      <div className="mx-auto max-w-7xl rounded-2xl border border-black/10 bg-white/80 backdrop-blur-xl shadow-lg">
        <div className="h-16 px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <NavLink
              to="/"
              onClick={closeMenu}
              className="text-xl font-bold text-red-600 flex items-center"
            >
              <img
                src="/delicial-logo.png"
                alt="logo"
                className="h-9 w-9 rounded-full"
              />
              <span className="ml-2 hidden sm:inline text-stone-900">
                Delicial
              </span>
            </NavLink>
          </div>

          <div className="hidden lg:flex items-center gap-2 rounded-xl border border-black/10 bg-white/70 px-2 py-1">
            {navTabs.map((tab) => (
              <NavLink
                key={tab.label}
                to={tab.to}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium transition ${
                    isActive
                      ? "bg-stone-900 text-white"
                      : "text-stone-700 hover:bg-stone-100"
                  }`
                }
              >
                {tab.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <NavLink
                  to="/notifications"
                  onClick={closeMenu}
                  className="h-10 w-10 rounded-full border border-stone-300 hover:bg-stone-100 transition grid place-items-center overflow-hidden"
                  aria-label="Open notifications"
                >
                  <img
                    src="/delicial-logo.png"
                    alt="notifications"
                    className="h-6 w-6 rounded-full object-cover"
                  />
                </NavLink>
                <NavLink
                  to="/profile"
                  onClick={closeMenu}
                  className="h-10 w-10 rounded-full border border-stone-300 text-stone-700 hover:bg-stone-100 transition grid place-items-center"
                  aria-label="Open profile"
                >
                  <CircleUserRound size={20} />
                </NavLink>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  onClick={closeMenu}
                  className="px-4 py-2 text-sm rounded-lg border border-stone-300 text-stone-700 hover:bg-stone-100 transition"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/signup"
                  onClick={closeMenu}
                  className="px-4 py-2 text-sm rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
                >
                  Sign Up
                </NavLink>
              </>
            )}
          </div>

          <button
            onClick={toggleMenu}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-lg hover:bg-stone-100 transition"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div
          className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
            isOpen ? "max-h-[460px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-4 pb-4 pt-1 border-t border-black/10 bg-white/90">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {navTabs.map((tab) => (
                <NavLink
                  key={tab.label}
                  to={tab.to}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `w-full rounded-lg border border-stone-200 px-3 py-2 text-left text-sm font-medium transition ${
                      isActive
                        ? "bg-stone-900 text-white"
                        : "text-stone-700 bg-white hover:bg-stone-100"
                    }`
                  }
                >
                  {tab.label}
                </NavLink>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-2">
              {isAuthenticated ? (
                <>
                  <NavLink
                    to="/notifications"
                    onClick={closeMenu}
                    className="w-full text-center px-3 py-2 text-sm rounded-lg border border-stone-300 text-stone-700 hover:bg-stone-100 transition inline-flex items-center justify-center gap-2"
                  >
                    <img
                      src="/delicial-logo.png"
                      alt="notifications"
                      className="h-4 w-4 rounded-full object-cover"
                    />
                    Notifications
                  </NavLink>
                  <NavLink
                    to="/profile"
                    onClick={closeMenu}
                    className="w-full text-center px-3 py-2 text-sm rounded-lg border border-stone-300 text-stone-700 hover:bg-stone-100 transition inline-flex items-center justify-center gap-2"
                  >
                    <CircleUserRound size={16} />
                    Profile
                  </NavLink>
                </>
              ) : (
                <>
                  <NavLink
                    to="/login"
                    onClick={closeMenu}
                    className="w-full text-center px-3 py-2 text-sm rounded-lg border border-stone-300 text-stone-700 hover:bg-stone-100 transition"
                  >
                    Login
                  </NavLink>
                  <NavLink
                    to="/signup"
                    onClick={closeMenu}
                    className="w-full text-center px-3 py-2 text-sm rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
                  >
                    Sign Up
                  </NavLink>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

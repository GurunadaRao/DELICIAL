import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navTabs = [
    { label: "Home", to: "/" },
    { label: "Menu", to: "/menu" },
    { label: "Checkout", to: "/Payment" },
    { label: "Reservation", to: "/reservation" },
    { label: "About Us", to: "/about" },
    { label: "Contact Us", to: "/contact" },
  ];
  const tabDropdownItems = {
    Menu: [
      { label: "Starters", to: "/menu/starters" },
      { label: "Main Course", to: "/menu/main-course" },
      { label: "Biryani", to: "/menu/biryani" },
      { label: "Desserts", to: "/menu/desserts" },
      { label: "Beverages", to: "/menu/beverages" },
      { label: "Salads", to: "/menu/salads" },
    ],
    Checkout: [
      { label: "Order Summary", to: "/checkout/order-summary" },
      { label: "Address", to: "/checkout/address" },
      { label: "Payment Method", to: "/checkout/payment-method" },
    ],
    Reservation: [
      { label: "Book Table", to: "/reservation/book-table" },
      { label: "Private Dining", to: "/reservation/private-dining" },
      { label: "Group Booking", to: "/reservation/group-booking" },
    ],
    "About Us": [
      { label: "Our Story", to: "/about/our-story" },
      { label: "Chefs", to: "/about/chefs" },
      { label: "Kitchen Standards", to: "/about/kitchen-standards" },
    ],
    "Contact Us": [
      { label: "Email Support", to: "/contact/email-support" },
      { label: "Phone", to: "/contact/phone" },
      { label: "Location", to: "/contact/location" },
    ],
  };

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
              <div key={tab.label} className="relative group">
                <NavLink
                  to={tab.to}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-sm font-medium transition inline-flex items-center gap-1 ${
                      isActive
                        ? "bg-stone-900 text-white"
                        : "text-stone-700 hover:bg-stone-100"
                    }`
                  }
                >
                  {tab.label}
                  {tab.label !== "Home" && (
                    <ChevronDown size={14} className="opacity-60" />
                  )}
                </NavLink>

                {tab.label !== "Home" && (
                  <div className="absolute left-0 top-full mt-2 w-56 rounded-xl border border-black/10 bg-white shadow-xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-200">
                    {(tabDropdownItems[tab.label] || []).map((item) => (
                      <NavLink
                        key={`${tab.label}-${item.label}`}
                        to={item.to}
                        onClick={closeMenu}
                        className="block w-full text-left px-3 py-2 rounded-lg text-sm text-stone-700 hover:bg-stone-100 transition"
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">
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
                <div
                  key={tab.label}
                  className="rounded-lg border border-stone-200 bg-white p-2"
                >
                  <NavLink
                    to={tab.to}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `w-full px-3 py-2 rounded-lg text-left text-sm font-medium transition inline-flex items-center justify-between ${
                        isActive
                          ? "bg-stone-900 text-white"
                          : "text-stone-700 bg-stone-50 hover:bg-stone-100"
                      }`
                    }
                  >
                    {tab.label}
                    {tab.label !== "Home" && (
                      <ChevronDown size={14} className="opacity-60" />
                    )}
                  </NavLink>

                  {tab.label !== "Home" && (
                    <div className="mt-1 grid grid-cols-1 gap-1">
                      {(tabDropdownItems[tab.label] || []).map((item) => (
                        <NavLink
                          key={`mobile-${tab.label}-${item.label}`}
                          to={item.to}
                          onClick={closeMenu}
                          className="px-3 py-2 rounded-lg text-xs font-medium text-stone-600 hover:text-red-700 hover:bg-red-50"
                        >
                          {item.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-2">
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
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

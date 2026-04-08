import {
  Facebook,
  Instagram,
  Link as LinkIcon,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Twitter,
} from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="mt-14 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl rounded-3xl overflow-hidden border border-black/10 bg-gradient-to-br from-stone-950 via-stone-900 to-red-950 text-white shadow-2xl">
        <div className="grid lg:grid-cols-5 gap-8 p-6 sm:p-8 lg:p-10">
          <div className="lg:col-span-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs font-medium text-amber-200">
              <Sparkles size={14} />
              Crafted Daily, Served Fresh
            </div>

            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight">
              Delicial
            </h2>

            <p className="mt-3 text-sm sm:text-base text-stone-200 max-w-md leading-relaxed">
              Taste the tradition, love the flavor. From signature classics to
              modern favorites, your next memorable meal starts here.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/15 bg-white/5 p-3">
                <div className="flex items-center gap-2 text-amber-200 text-sm font-medium">
                  <Phone size={14} />
                  Call Us
                </div>
                <p className="text-sm text-stone-200 mt-1">+91 90000 12345</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/5 p-3">
                <div className="flex items-center gap-2 text-amber-200 text-sm font-medium">
                  <MapPin size={14} />
                  Visit Us
                </div>
                <p className="text-sm text-stone-200 mt-1">Hyderabad, India</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3 text-amber-200">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-stone-200">
              <li>
                <Link to="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-white transition">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-white transition">
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3 text-amber-200">
              Account
            </h3>
            <ul className="space-y-2 text-sm text-stone-200">
              <li>
                <Link to="/reservation" className="hover:text-white transition">
                  Reservation
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3 text-amber-200">
              Connect
            </h3>
            <div className="flex gap-3 mt-2">
              <Link
                to="/contact"
                className="rounded-xl border border-white/20 bg-white/10 p-2.5 hover:bg-white/20 transition"
              >
                <LinkIcon size={18} />
              </Link>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/20 bg-white/10 p-2.5 hover:bg-white/20 transition"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/20 bg-white/10 p-2.5 hover:bg-white/20 transition"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/20 bg-white/10 p-2.5 hover:bg-white/20 transition"
              >
                <Twitter size={18} />
              </a>
              <a
                href="mailto:ourdelicial@example.com"
                className="rounded-xl border border-white/20 bg-white/10 p-2.5 hover:bg-white/20 transition"
              >
                <Mail size={18} />
              </a>
            </div>

            <p className="text-xs text-stone-300 mt-4 leading-relaxed">
              Follow us for limited-time specials, chef events, and new seasonal
              launches.
            </p>
          </div>
        </div>

        <div className="border-t border-white/15 px-6 sm:px-8 lg:px-10 py-4 sm:py-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs sm:text-sm text-stone-300">
          <p>© {new Date().getFullYear()} Delicial. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Privacy</span>
            <span className="text-stone-500">•</span>
            <span>Terms</span>
            <span className="text-stone-500">•</span>
            <span>Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

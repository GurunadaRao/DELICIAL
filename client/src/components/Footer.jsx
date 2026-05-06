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
//this is the end
const Footer = () => {
  return (
    <footer className="relative z-10 mt-8 w-full overflow-hidden pt-16 pb-8 px-4 sm:px-6 lg:px-10">
      <div className="pointer-events-none absolute top-0 left-1/2 z-0 h-full w-full -translate-x-1/2 select-none">
        <div className="absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-rose-600/20 blur-3xl" />
        <div className="absolute right-1/4 -bottom-24 h-80 w-80 rounded-full bg-rose-600/20 blur-3xl" />
      </div>

      <div className="glass relative mx-auto flex max-w-6xl flex-col gap-8 rounded-2xl px-6 py-10 md:flex-row md:items-start md:justify-between md:gap-12">
        <style jsx global>{`
          .glass {
            backdrop-filter: blur(3px) saturate(180%);
            background: radial-gradient(
              circle,
              #fff9 0%,
              #ffdce64d 60%,
              #f9f2f4 100%
            );
            border: 1px solid #ff96b41a;
            justify-content: center;
            align-items: center;
            transition: all 0.3s;
            display: flex;
          }
          .glass:where(.dark, .dark *) {
            display: flex;
            backdrop-filter: blur(2px) !important;
            background: radial-gradient(
              circle,
              #ffffff1a 0%,
              #1e00001a 60%,
              #2a0e0e 100%
            ) !important;
            border: 1px solid #ffffff0d !important;
            border-radius: 16px !important;
            justify-content: center !important;
            align-items: center !important;
          }
        `}</style>

        <div className="flex flex-col items-center md:items-start md:max-w-md">
          <Link to="/" className="mb-4 flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Delicial"
              className="h-10 w-10 rounded-full object-cover shadow-md"
            />
            <span className="bg-gradient-to-br from-rose-500 to-rose-700 bg-clip-text text-xl font-semibold tracking-tight text-transparent">
              Delicial
            </span>
          </Link>

          <p className="text-stone-700 mb-6 max-w-xs text-center text-sm md:text-left">
            Crafted daily, served fresh. Explore our menu, discover chef picks,
            and enjoy a smooth ordering experience.
          </p>

          <div className="mt-2 flex gap-3 text-rose-500">
            <a
              href="https://twitter.com"
              aria-label="Twitter"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-stone-900 transition"
            >
              <Twitter size={18} />
            </a>
            <a
              href="https://github.com"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-stone-900 transition"
            >
              <LinkIcon size={18} />
            </a>
            <a
              href="https://linkedin.com"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-stone-900 transition"
            >
              <Sparkles size={18} />
            </a>
          </div>
        </div>

        <nav className="flex w-full flex-col gap-9 text-center md:w-auto md:flex-row md:justify-end md:text-left">
          <div>
            <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-rose-500">
              Explore
            </div>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-stone-700/80 hover:text-stone-950 transition"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/menu"
                  className="text-stone-700/80 hover:text-stone-950 transition"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link
                  to="/qr-menu"
                  className="text-stone-700/80 hover:text-stone-950 transition"
                >
                  QR Menu
                </Link>
              </li>
              <li>
                <Link
                  to="/public-menu"
                  className="text-stone-700/80 hover:text-stone-950 transition"
                >
                  Public Menu
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-rose-500">
              Account
            </div>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/reservation"
                  className="text-stone-700/80 hover:text-stone-950 transition"
                >
                  Reservation
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-stone-700/80 hover:text-stone-950 transition"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-stone-700/80 hover:text-stone-950 transition"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="text-stone-700/80 hover:text-stone-950 transition"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-rose-500">
              Connect
            </div>
            <div className="flex flex-wrap justify-center gap-3 md:justify-start">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-rose-200 bg-white/60 p-2.5 text-rose-500 hover:bg-white transition"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-rose-200 bg-white/60 p-2.5 text-rose-500 hover:bg-white transition"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="mailto:hello@delicial.com"
                className="rounded-xl border border-rose-200 bg-white/60 p-2.5 text-rose-500 hover:bg-white transition"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
              <a
                href="tel:+91 90000 12345"
                className="rounded-xl border border-rose-200 bg-white/60 p-2.5 text-rose-500 hover:bg-white transition"
                aria-label="Phone"
              >
                <Phone size={18} />
              </a>
            </div>

            <p className="text-xs text-stone-700 mt-4 leading-relaxed max-w-xs md:max-w-sm">
              Follow us for seasonal specials, chef updates, and the latest menu
              highlights.
            </p>
          </div>
        </nav>
      </div>

      <div className="text-stone-700 relative z-10 mt-10 text-center text-xs">
        <span>
          &copy; {new Date().getFullYear()} Delicial. All rights reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;

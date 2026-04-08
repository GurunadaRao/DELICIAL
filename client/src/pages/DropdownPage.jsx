import { Link, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import { dropdownRouteByPath } from "./dropdownConfig";

export default function DropdownPage() {
  const location = useLocation();
  const data = dropdownRouteByPath[location.pathname] || {
    title: "Section",
    description:
      "This section is being prepared. Use the button below to continue.",
    cta: "Go Home",
    to: "/",
  };

  return (
    <div className="app-page-bg">
      <Navbar />
      <main className="app-page-main max-w-4xl text-center">
        <section className="app-surface-card p-6 sm:p-10">
          <p className="app-kicker">Quick Section</p>
          <h1 className="app-title sm:text-5xl">{data.title}</h1>
          <p className="app-subtitle max-w-2xl mx-auto">{data.description}</p>

          <Link
            to={data.to}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700"
          >
            {data.cta} <ArrowRight size={16} />
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}

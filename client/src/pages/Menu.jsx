import React, { useMemo, useState } from "react";
import MenuCard from "../components/Menucard";
import Navbar from "../components/navbar";
import { motion } from "framer-motion";
import {
  ArrowDownAZ,
  Flame,
  Leaf,
  Search,
  Sparkles,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { useMenuProducts } from "../presentation/hooks";

const Menu = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [quickFilter, setQuickFilter] = useState("all");
  const [sortBy, setSortBy] = useState("recommended");
  const [activeCategory, setActiveCategory] = useState(null);
  const { menuItems, loading, error } = useMenuProducts();

  const filteredAndSortedItems = useMemo(() => {
    let nextItems = [...menuItems];

    if (searchTerm.trim()) {
      const normalizedSearch = searchTerm.toLowerCase();
      nextItems = nextItems.filter((item) =>
        item.name.toLowerCase().includes(normalizedSearch),
      );
    }

    if (vegOnly) {
      nextItems = nextItems.filter((item) => Boolean(item.isVeg));
    }

    if (quickFilter === "spicy") {
      nextItems = nextItems.filter((item) => Boolean(item.isSpicy));
    }

    if (quickFilter === "sweet") {
      nextItems = nextItems.filter((item) => Boolean(item.isSweet));
    }

    if (quickFilter === "cold") {
      nextItems = nextItems.filter((item) => Boolean(item.isChill));
    }

    if (sortBy === "price-low") {
      nextItems.sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
    }

    if (sortBy === "price-high") {
      nextItems.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
    }

    if (sortBy === "name") {
      nextItems.sort((a, b) => String(a.name).localeCompare(String(b.name)));
    }

    return nextItems;
  }, [menuItems, searchTerm, vegOnly, quickFilter, sortBy]);

  const groupedItems = useMemo(() => {
    const groups = {};
    for (const item of filteredAndSortedItems) {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
    }
    return groups;
  }, [filteredAndSortedItems]);

  const menuCategories = useMemo(
    () => Object.keys(groupedItems),
    [groupedItems],
  );

  const jumpToCategory = (category) => {
    const section = document.getElementById(`menu-category-${category}`);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveCategory(category);
    }
  };

  const clearFilters = () => {
    setSearchTerm("");
    setVegOnly(false);
    setQuickFilter("all");
    setSortBy("recommended");
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-stone-100">
        <section className="relative overflow-hidden border-b border-black/10 bg-gradient-to-br from-stone-950 via-stone-900 to-red-950 pt-28 pb-14 text-white">
          <div className="absolute -top-12 -right-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-red-500/25 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-amber-200">
              <Sparkles size={14} />
              Curated Collection
            </div>
            <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-black tracking-tight">
              Signature Menu
            </h1>
            <p className="mt-3 max-w-2xl text-sm sm:text-base md:text-lg text-stone-200">
              Explore seasonal ingredients, chef-led plating, and elevated
              classics crafted for a premium dining experience.
            </p>

            <div className="mt-7 grid max-w-xl grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
                <p className="text-xs uppercase tracking-[0.16em] text-stone-300">
                  Categories
                </p>
                <p className="mt-1 text-2xl font-black">
                  {menuCategories.length}
                </p>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
                <p className="text-xs uppercase tracking-[0.16em] text-stone-300">
                  Dishes
                </p>
                <p className="mt-1 text-2xl font-black">{menuItems.length}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
          <div className="rounded-2xl border border-black/10 bg-white p-4 sm:p-5 shadow-sm">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="inline-flex items-center gap-2 text-stone-700 font-semibold">
                <UtensilsCrossed size={18} className="text-red-600" />
                Browse by taste, style, and course
              </div>
              <div className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto">
                <div className="relative w-full sm:w-[420px]">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
                  />
                  <input
                    type="text"
                    placeholder="Search for dishes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    aria-label="Search menu items"
                    className="w-full rounded-xl border border-stone-300 bg-stone-50 py-2.5 pl-9 pr-4 text-stone-900 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-400 transition"
                  />
                </div>
                <button
                  onClick={clearFilters}
                  aria-label="Clear all filters"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-stone-700 hover:bg-stone-100 transition"
                >
                  <X size={16} />
                  Clear
                </button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                onClick={() => setVegOnly((prev) => !prev)}
                aria-pressed={vegOnly}
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] transition ${
                  vegOnly
                    ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                    : "border-stone-300 bg-stone-50 text-stone-700 hover:border-emerald-300"
                }`}
              >
                <Leaf size={13} /> Veg Only
              </button>

              <button
                onClick={() =>
                  setQuickFilter((prev) => (prev === "spicy" ? "all" : "spicy"))
                }
                aria-pressed={quickFilter === "spicy"}
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] transition ${
                  quickFilter === "spicy"
                    ? "border-red-300 bg-red-50 text-red-700"
                    : "border-stone-300 bg-stone-50 text-stone-700 hover:border-red-300"
                }`}
              >
                <Flame size={13} /> Spicy
              </button>

              <button
                onClick={() =>
                  setQuickFilter((prev) => (prev === "sweet" ? "all" : "sweet"))
                }
                aria-pressed={quickFilter === "sweet"}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] transition ${
                  quickFilter === "sweet"
                    ? "border-pink-300 bg-pink-50 text-pink-700"
                    : "border-stone-300 bg-stone-50 text-stone-700 hover:border-pink-300"
                }`}
              >
                Sweet
              </button>

              <button
                onClick={() =>
                  setQuickFilter((prev) => (prev === "cold" ? "all" : "cold"))
                }
                aria-pressed={quickFilter === "cold"}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] transition ${
                  quickFilter === "cold"
                    ? "border-cyan-300 bg-cyan-50 text-cyan-700"
                    : "border-stone-300 bg-stone-50 text-stone-700 hover:border-cyan-300"
                }`}
              >
                Cold
              </button>

              <label className="ml-auto inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-stone-500">
                <ArrowDownAZ size={13} />
                Sort
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-700 focus:outline-none focus:ring-2 focus:ring-red-200"
                  aria-label="Sort menu items"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </label>
            </div>

            {menuCategories.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {menuCategories.slice(0, 10).map((category) => (
                  <button
                    key={category}
                    onClick={() => jumpToCategory(category)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] transition ${
                      activeCategory === category
                        ? "border-red-300 bg-red-50 text-red-700"
                        : "border-stone-300 bg-stone-50 text-stone-700 hover:border-red-300 hover:text-red-700 hover:bg-red-50"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {loading ? (
          <div className="mx-auto max-w-7xl px-4 sm:px-6 pb-10">
            <div className="rounded-2xl border border-black/10 bg-white p-10 text-center text-stone-500">
              Loading menu...
            </div>
          </div>
        ) : error ? (
          <div className="mx-auto max-w-7xl px-4 sm:px-6 pb-10">
            <div className="rounded-2xl border border-red-200 bg-red-50 p-10 text-center text-red-700">
              {error}
            </div>
          </div>
        ) : filteredAndSortedItems.length === 0 ? (
          <div className="mx-auto max-w-7xl px-4 sm:px-6 pb-10">
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center">
              <p className="text-stone-700 font-medium">
                No matching dishes found.
              </p>
              <button
                onClick={clearFilters}
                className="mt-3 rounded-lg bg-red-600 text-white px-4 py-2 text-sm font-semibold hover:bg-red-700 transition"
              >
                Reset Filters
              </button>
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-7xl px-4 sm:px-6 pb-10 grid gap-6 lg:grid-cols-[250px_1fr]">
            <aside className="hidden lg:block">
              <div className="sticky top-24 rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
                <h2 className="text-sm font-black uppercase tracking-[0.12em] text-stone-700">
                  Categories
                </h2>
                <div className="mt-3 space-y-1.5 max-h-[65vh] overflow-y-auto pr-1">
                  {menuCategories.map((category) => (
                    <button
                      key={`sidebar-${category}`}
                      onClick={() => jumpToCategory(category)}
                      className={`w-full rounded-lg px-3 py-2 text-left text-sm font-semibold transition ${
                        activeCategory === category
                          ? "bg-red-50 text-red-700"
                          : "text-stone-700 hover:bg-stone-100"
                      }`}
                    >
                      <span>{category}</span>
                      <span className="ml-2 text-xs text-stone-500">
                        {groupedItems[category]?.length || 0}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            <main>
              {menuCategories.map((category) => {
                const categoryItems = groupedItems[category] || [];

                return (
                  <section
                    id={`menu-category-${category}`}
                    key={category}
                    className="mb-12"
                    aria-labelledby={`heading-${category}`}
                  >
                    <div className="mb-5">
                      <h2
                        id={`heading-${category}`}
                        className="text-2xl sm:text-3xl font-black text-stone-900"
                      >
                        {category}
                      </h2>
                      <p className="mt-1 text-sm text-stone-500">
                        {categoryItems.length} items in this section
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                      {categoryItems.map((item, idx) => (
                        <motion.div
                          key={item._id || idx}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: idx * 0.04 }}
                        >
                          <MenuCard
                            id={item._id}
                            name={item.name}
                            price={item.price}
                            desc={item.description}
                            img={item.image}
                            isVeg={item.isVeg}
                            isSpicy={item.isSpicy}
                            isChill={item.isChill}
                            isSweet={item.isSweet}
                          />
                        </motion.div>
                      ))}
                    </div>
                  </section>
                );
              })}
            </main>
          </div>
        )}

        <section className="mt-8 border-t border-black/10 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-600">
              Member Benefit
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-black text-stone-900">
              20% off your first curated order
            </h2>
            <p className="mt-2 text-stone-600 text-sm sm:text-base">
              Use code DELICIAL20 during checkout to unlock your welcome offer.
            </p>
            <button className="mt-5 rounded-full bg-red-600 text-white px-8 py-3 font-semibold hover:bg-red-700 transition">
              Order Now
            </button>
          </div>
        </section>
      </div>
    </>
  );
};

export default Menu;

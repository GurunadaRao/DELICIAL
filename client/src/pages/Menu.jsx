import React, { useMemo, useState } from "react";
import MenuCard from "../components/Menucard";
import Navbar from "../components/navbar";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDownAZ,
  Flame,
  Leaf,
  Search,
  Sparkles,
  UtensilsCrossed,
  X,
  Snowflake,
  Candy,
  Filter,
} from "lucide-react";
import { useMenuProducts } from "../presentation/hooks";

// UI Components
import Button from "../components/ui/Button";
import TextField from "../components/ui/TextField";
import Chip from "../components/ui/Chip";
import IconButton from "../components/ui/IconButton";
import Card from "../components/ui/Card";

void motion;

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
      const offset = 140; // sticky header offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = section.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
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
    <div className="min-h-screen bg-surface selection:bg-primary-container selection:text-on-primary-container">
      <Navbar />

      {/* M3 Hero Section */}
      <section className="bg-surface-container pt-28 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-sm bg-secondary-container px-3 py-1 text-xs font-bold uppercase tracking-wider text-on-secondary-container">
                <Sparkles size={14} />
                Signature Selection
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-on-surface tracking-tight leading-tight">
                Crafted for <br className="hidden sm:block" />
                <span className="text-primary italic">Every Palate</span>
              </h1>
              <p className="text-on-surface-variant text-base sm:text-lg">
                Discover our chef-curated signature plates, blending seasonal
                ingredients with elevated techniques.
              </p>
            </div>

            <div className="flex gap-4">
              <Card
                className="flex-1 md:w-32 bg-surface text-center p-4"
                variant="outlined"
              >
                <p className="text-xs uppercase font-bold text-on-surface-variant opacity-70">
                  Categories
                </p>
                <p className="text-3xl font-black text-primary">
                  {menuCategories.length}
                </p>
              </Card>
              <Card
                className="flex-1 md:w-32 bg-surface text-center p-4"
                variant="outlined"
              >
                <p className="text-xs uppercase font-bold text-on-surface-variant opacity-70">
                  Signature
                </p>
                <p className="text-3xl font-black text-primary">
                  {menuItems.length}
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Filter Bar */}
      <section className="sticky top-[88px] z-30 bg-surface/95 backdrop-blur-md border-b border-outline-variant py-4 shadow-sm transition-all duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="w-full md:flex-1 relative group">
                <TextField
                  label="Search for your favorite dishes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  icon={Search}
                  className="w-full"
                />
                {searchTerm && (
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20">
                    <IconButton
                      icon={X}
                      variant="standard"
                      onClick={() => setSearchTerm("")}
                      className="hover:bg-primary/10 text-primary"
                    />
                  </div>
                )}
              </div>

              <div className="flex gap-2 w-full sm:w-auto">
                <div className="flex-1 sm:w-48 relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full h-14 rounded-sm border border-outline bg-surface px-4 text-sm font-semibold text-on-surface outline-none focus:border-primary transition-all appearance-none"
                    aria-label="Sort menu items"
                  >
                    <option value="recommended">Recommended</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name: A to Z</option>
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant">
                    <ArrowDownAZ size={18} />
                  </div>
                </div>
                <Button
                  variant="tonal"
                  iconPrefix={X}
                  onClick={clearFilters}
                  className="h-14 px-6"
                >
                  Clear
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pb-2 overflow-x-auto scrollbar-hide">
              <Chip
                label="Veg Only"
                icon={Leaf}
                selected={vegOnly}
                onClick={() => setVegOnly(!vegOnly)}
              />
              <Chip
                label="Spicy"
                icon={Flame}
                selected={quickFilter === "spicy"}
                onClick={() =>
                  setQuickFilter((prev) => (prev === "spicy" ? "all" : "spicy"))
                }
              />
              <Chip
                label="Cold"
                icon={Snowflake}
                selected={quickFilter === "cold"}
                onClick={() =>
                  setQuickFilter((prev) => (prev === "cold" ? "all" : "cold"))
                }
              />
              <Chip
                label="Sweet"
                icon={Candy}
                selected={quickFilter === "sweet"}
                onClick={() =>
                  setQuickFilter((prev) => (prev === "sweet" ? "all" : "sweet"))
                }
              />

              <div className="h-6 w-px bg-outline-variant mx-2 hidden sm:block" />

              {menuCategories.map((category) => (
                <Chip
                  key={category}
                  label={category}
                  selected={activeCategory === category}
                  onClick={() => jumpToCategory(category)}
                  variant="assist"
                  className={
                    activeCategory === category ? "ring-2 ring-primary" : ""
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="text-on-surface-variant font-medium">
              Preparing our signature menu...
            </p>
          </div>
        ) : error ? (
          <Card
            variant="filled"
            className="bg-red-50 border border-red-200 p-8 text-center"
          >
            <h3 className="text-xl font-bold text-red-700 mb-2">
              Oops! Something went wrong
            </h3>
            <p className="text-red-600 mb-6">{error}</p>
            <Button variant="filled" onClick={() => window.location.reload()}>
              Try Again
            </Button>
          </Card>
        ) : filteredAndSortedItems.length === 0 ? (
          <Card variant="tonal" className="p-12 text-center max-w-lg mx-auto">
            <Search
              size={48}
              className="mx-auto text-on-surface-variant opacity-30 mb-4"
            />
            <h3 className="text-xl font-bold text-on-surface mb-2">
              No matching dishes
            </h3>
            <p className="text-on-surface-variant mb-6">
              We couldn't find anything matching your current filters. Try
              adjusting your search or preferences.
            </p>
            <Button variant="filled" onClick={clearFilters}>
              Reset Filters
            </Button>
          </Card>
        ) : (
          <div className="grid lg:grid-cols-[240px_1fr] gap-10">
            {/* Sidebar Rail */}
            <aside className="hidden lg:block">
              <div className="sticky top-52 space-y-6">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-4 px-3">
                    Categories
                  </h3>
                  <nav className="space-y-1">
                    {menuCategories.map((category) => (
                      <button
                        key={`rail-${category}`}
                        onClick={() => jumpToCategory(category)}
                        className={`w-full group relative flex items-center justify-between rounded-sm px-3 py-3 text-sm font-semibold transition-all ${
                          activeCategory === category
                            ? "bg-primary-container text-on-primary-container"
                            : "text-on-surface-variant hover:bg-surface-variant/40"
                        }`}
                      >
                        <span className="relative z-10">{category}</span>
                        <span
                          className={`text-xs font-bold opacity-60 ${activeCategory === category ? "text-on-primary-container" : "text-on-surface-variant"}`}
                        >
                          {groupedItems[category]?.length || 0}
                        </span>
                      </button>
                    ))}
                  </nav>
                </div>

                <Card
                  variant="outlined"
                  className="p-4 bg-primary/5 border-primary/20"
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-2 flex items-center gap-2">
                    <Filter size={14} /> Smart Tips
                  </h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Try the <strong>Veg Only</strong> filter for 100%
                    plant-based signature dishes.
                  </p>
                </Card>
              </div>
            </aside>

            {/* Dishes Grid */}
            <div className="space-y-16">
              {menuCategories.map((category) => (
                <section
                  key={category}
                  id={`menu-category-${category}`}
                  className="scroll-mt-60"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <h2 className="text-3xl font-black text-on-surface">
                      {category}
                    </h2>
                    <div className="h-px flex-1 bg-outline-variant" />
                    <span className="text-sm font-bold text-on-surface-variant opacity-60">
                      {groupedItems[category]?.length} items
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    <AnimatePresence>
                      {groupedItems[category].map((item, idx) => (
                        <motion.div
                          key={item._id || idx}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.2, delay: idx * 0.03 }}
                        >
                          <MenuCard {...item} />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </section>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer CTA */}
      <section className="bg-surface-container-highest py-16 text-center border-t border-outline-variant mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-3">
            Limited Time Offer
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-on-surface mb-4">
            Enjoy 20% off your first order
          </h2>
          <p className="text-on-surface-variant max-w-lg mx-auto mb-8">
            Experience the Delicial signature menu at a special price. Use code{" "}
            <strong>DELICIAL20</strong> during checkout.
          </p>
          <Button
            variant="filled"
            className="px-10 h-14"
            onClick={() => jumpToCategory(menuCategories[0])}
          >
            Browse Menu
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Menu;

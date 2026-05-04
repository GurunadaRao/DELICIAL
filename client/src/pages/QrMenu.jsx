import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Leaf, Phone, X } from "lucide-react";
import { useMenuProducts } from "../presentation/hooks";
import Chip from "../components/ui/Chip";

const restaurantMeta = {
  delicial: {
    name: "Delicial",
    phone: "+1 (555) 123-4567",
    note: "Browse the public menu and explore the available dishes.",
  },
};

const preferredCategoryOrder = [
  "Soups",
  "Starters",
  "Combos",
  "Main Course",
  "Rice",
  "Biryani",
  "Noodles",
  "Drinks",
  "Desserts",
];

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const slugify = (value) =>
  String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const formatCurrency = (value) => currency.format(Number(value || 0));

export default function QrMenu() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { menuItems, loading, error } = useMenuProducts();
  const [activeCategory, setActiveCategory] = useState("");
  const carouselRef = useRef(null);
  const carouselTrackRef = useRef(null);

  const restaurantId = searchParams.get("restaurantId") || "delicial";
  const restaurantKey = slugify(restaurantId) || "delicial";
  const restaurant = restaurantMeta[restaurantKey] || restaurantMeta.delicial;

  const groupedMenu = useMemo(() => {
    const categories = {};

    for (const item of menuItems) {
      const categoryName = item.category || "Other";
      if (!categories[categoryName]) {
        categories[categoryName] = [];
      }
      categories[categoryName].push(item);
    }

    const categoryEntries = Object.entries(categories)
      .map(([categoryName, items]) => ({
        categoryName,
        items,
        priceGroups: Object.entries(
          items.reduce((groups, item) => {
            const nextKey = Number(item.price || 0);
            if (!groups[nextKey]) groups[nextKey] = [];
            groups[nextKey].push(item);
            return groups;
          }, {}),
        )
          .map(([price, itemsInGroup]) => ({
            price: Number(price),
            items: itemsInGroup,
          }))
          .sort((a, b) => a.price - b.price),
      }))
      .sort((a, b) => {
        const leftIndex = preferredCategoryOrder.indexOf(a.categoryName);
        const rightIndex = preferredCategoryOrder.indexOf(b.categoryName);

        if (leftIndex === -1 && rightIndex === -1) {
          return a.categoryName.localeCompare(b.categoryName);
        }

        if (leftIndex === -1) return 1;
        if (rightIndex === -1) return -1;

        return leftIndex - rightIndex;
      });

    return categoryEntries;
  }, [menuItems]);

  const carouselItems = useMemo(() => menuItems.slice(0, 12), [menuItems]);

  const spotlightItem = useMemo(() => {
    const availableItems = menuItems.filter((item) => item?._id);
    if (availableItems.length === 0) return null;

    return (
      availableItems.find((item) => item.image) ||
      availableItems.find((item) => item.isAvailable !== false) ||
      availableItems[0]
    );
  }, [menuItems]);

  const carouselRailItems = useMemo(
    () => [...carouselItems, ...carouselItems],
    [carouselItems],
  );

  useEffect(() => {
    const carousel = carouselRef.current;
    const track = carouselTrackRef.current;

    if (!carousel || !track || carouselItems.length < 2) {
      return undefined;
    }

    let animationFrame = 0;
    let previousTime = 0;
    let paused = false;
    const speed = 0.045;

    const loop = (time) => {
      if (!previousTime) {
        previousTime = time;
      }

      const delta = time - previousTime;
      previousTime = time;

      if (!paused) {
        carousel.scrollLeft += delta * speed;

        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0 && carousel.scrollLeft >= halfWidth) {
          carousel.scrollLeft -= halfWidth;
        }
      }

      animationFrame = window.requestAnimationFrame(loop);
    };

    const handleMouseEnter = () => {
      paused = true;
    };

    const handleMouseLeave = () => {
      paused = false;
      previousTime = 0;
    };

    carousel.addEventListener("mouseenter", handleMouseEnter);
    carousel.addEventListener("mouseleave", handleMouseLeave);
    animationFrame = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      carousel.removeEventListener("mouseenter", handleMouseEnter);
      carousel.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [carouselItems.length]);

  const jumpToCategory = (categoryName) => {
    const element = document.getElementById(
      `qr-category-${slugify(categoryName)}`,
    );
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveCategory(categoryName);
    }
  };

  const openProductPage = (productId) => {
    if (!productId) return;
    navigate(`/product/${productId}`);
  };

  return (
    <div className="qr-menu-surface min-h-screen bg-white text-stone-950">
      <header className="sticky top-0 z-40 border-b border-stone-100 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="min-w-0">
            <p className="qr-menu-kicker text-[11px] font-bold uppercase tracking-[0.32em] text-stone-500">
              Public Menu
            </p>
            <h1 className="qr-menu-title truncate text-2xl font-light tracking-[0.28em] sm:text-3xl lg:text-4xl">
              {restaurant.name}
            </h1>
            <p className="text-xs text-stone-500 sm:text-sm lg:text-base">
              Public menu · Browse and order without signing in
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={`tel:${restaurant.phone}`}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-stone-200 bg-white px-4 text-sm font-semibold text-stone-700 transition hover:border-stone-400"
            >
              <Phone size={16} />
              Call
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-32 pt-4 sm:px-6 sm:pt-6 lg:px-8">
        {carouselItems.length > 0 ? (
          <section className="mt-4">
            {spotlightItem ? (
              <button
                type="button"
                onClick={() => openProductPage(spotlightItem._id)}
                className="mb-5 w-full overflow-hidden rounded-[28px] border border-stone-200 bg-[radial-gradient(circle_at_top_left,_rgba(220,38,38,0.12),_transparent_42%),linear-gradient(135deg,#fff_0%,#fff8f4_100%)] p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white p-1 shadow-sm">
                    <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-stone-50">
                      {spotlightItem.image ? (
                        <img
                          src={spotlightItem.image}
                          alt={spotlightItem.name}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-stone-100 text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-500">
                          Dish
                        </div>
                      )}
                    </div>

                    <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-white bg-red-500 shadow-sm" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-red-500">
                      House Pick
                    </p>
                    <h2 className="qr-menu-title truncate text-xl font-light uppercase tracking-[0.12em] text-stone-950 sm:text-2xl">
                      {spotlightItem.name}
                    </h2>
                    <p className="mt-1 text-sm text-stone-500">
                      {spotlightItem.category || "Chef's choice"} · Tap to open
                      the item page
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-stone-400">
                      From
                    </p>
                    <p className="text-2xl font-light text-red-500">
                      {formatCurrency(spotlightItem.price)}
                    </p>
                  </div>
                </div>
              </button>
            ) : null}

            <div className="mb-3 flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-stone-500">
                  Featured Items
                </p>
                <h2 className="qr-menu-title text-2xl font-light uppercase tracking-[0.12em] text-stone-950 sm:text-3xl">
                  Tap to open item
                </h2>
              </div>
              <p className="hidden text-sm text-stone-500 sm:block">
                Swipe horizontally
              </p>
            </div>

            <div
              ref={carouselRef}
              className="-mx-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
            >
              <div
                ref={carouselTrackRef}
                className="flex min-w-max gap-4 snap-x snap-mandatory"
              >
                {carouselRailItems.map((item, index) => {
                  const unavailable = item.isAvailable === false;
                  return (
                    <button
                      key={`carousel-${item._id}-${index}`}
                      type="button"
                      onClick={() => openProductPage(item._id)}
                      className="group flex w-[9rem] shrink-0 snap-start flex-col items-center text-center"
                    >
                      <div className="relative mb-3 flex h-28 w-28 items-center justify-center rounded-full border border-stone-200 bg-stone-50 p-2 shadow-sm transition group-hover:scale-[1.03]">
                        <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-stone-100 to-stone-200 text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
                              Item
                            </div>
                          )}
                        </div>

                        {unavailable ? (
                          <span className="absolute inset-x-4 bottom-2 rounded-full bg-stone-900/80 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                            Sold out
                          </span>
                        ) : null}
                      </div>

                      <p className="line-clamp-2 text-sm font-medium leading-5 text-stone-800">
                        {item.name}
                      </p>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-red-500">
                        {formatCurrency(item.price)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        ) : null}

        <section className="mt-4 hidden border-b border-stone-100 bg-white/95 backdrop-blur-md sm:block">
          <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide">
            {groupedMenu.map((section) => (
              <Chip
                key={section.categoryName}
                label={section.categoryName}
                selected={activeCategory === section.categoryName}
                onClick={() => jumpToCategory(section.categoryName)}
                variant="filter"
                className="whitespace-nowrap"
              />
            ))}
          </div>
        </section>

        {loading ? (
          <div className="mt-8 space-y-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-28 animate-pulse rounded-2xl border border-stone-100 bg-stone-50"
              />
            ))}
          </div>
        ) : error ? (
          <div className="mt-8 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            {error}
          </div>
        ) : (
          <div className="mt-4 grid gap-10 xl:grid-cols-2 xl:gap-x-12 xl:gap-y-10 2xl:grid-cols-3">
            {groupedMenu.map((section) => (
              <section
                key={section.categoryName}
                id={`qr-category-${slugify(section.categoryName)}`}
                className="scroll-mt-36 bg-white p-0"
              >
                <div className="mb-3 border-b border-amber-200/70 pb-3">
                  <div className="min-w-0">
                    <h3 className="qr-menu-section-title text-[2rem] font-light uppercase tracking-[0.12em] text-stone-950 sm:text-[2.4rem]">
                      {section.categoryName}
                    </h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.22em] text-stone-400">
                      {section.items.length} items
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {section.priceGroups.map((group) => (
                    <div
                      key={`${section.categoryName}-${group.price}`}
                      className="border-t border-stone-200 pt-3 first:border-t-0 first:pt-0"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0 flex-1 space-y-2">
                          {group.items.map((item) => {
                            const unavailable = item.isAvailable === false;
                            return (
                              <button
                                key={item._id}
                                type="button"
                                onClick={() => openProductPage(item._id)}
                                className="flex w-full items-center gap-2 text-left text-[15px] leading-5 text-stone-700 transition hover:text-stone-950 sm:text-base"
                              >
                                <span
                                  className={
                                    unavailable ? "line-through" : undefined
                                  }
                                >
                                  {item.name}
                                </span>
                                {item.isVeg ? (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                                    <Leaf size={12} /> Veg
                                  </span>
                                ) : null}
                                {unavailable ? (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2 py-0.5 text-[11px] font-semibold text-stone-500">
                                    <X size={12} /> Sold out
                                  </span>
                                ) : null}
                              </button>
                            );
                          })}
                        </div>

                        <div className="shrink-0 pl-3 text-[2rem] font-light leading-none text-red-500 sm:text-[2.25rem]">
                          {formatCurrency(group.price)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

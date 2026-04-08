import React, { useEffect, useMemo, useState } from "react";
import MenuCard from "../components/Menucard";
import Navbar from "../components/navbar";
import { motion } from "framer-motion";
import { useMenuProducts } from "../presentation/hooks";

const Menu = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { menuItems, loading, error } = useMenuProducts();

  const groupedItems = useMemo(() => {
    const groups = {};
    for (const item of menuItems) {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
    }
    return groups;
  }, [menuItems]);

  const menuCategories = useMemo(
    () => Object.keys(groupedItems),
    [groupedItems],
  );

  const scrollRefs = useMemo(() => {
    const refs = {};
    for (const category of menuCategories) {
      refs[category] = React.createRef();
    }
    return refs;
  }, [menuCategories]);

  const scroll = (category, direction) => {
    const ref = scrollRefs[category];
    if (ref?.current) {
      const scrollAmount = direction === "left" ? -400 : 400;
      ref.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const filteredItems = menuItems.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        <div className="bg-red-600 text-white py-12 sm:py-16 text-center">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 mt-8 sm:mt-10">
              Our Menu
            </h1>
            <p className="text-base sm:text-xl opacity-90">
              Discover our culinary delights
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-0">
            <input
              type="text"
              placeholder="Search for dishes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-[420px] px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition"
            />
            <button
              onClick={() => setSearchTerm("")}
              className="sm:ml-2 bg-gray-300 text-gray-800 px-4 py-2.5 rounded-lg hover:bg-gray-400 transition"
            >
              Clear
            </button>
          </div>
        </div>

        {loading ? (
          <div className="max-w-7xl mx-auto px-4 py-16 text-center text-gray-500">
            Loading menu...
          </div>
        ) : error ? (
          <div className="max-w-7xl mx-auto px-4 py-16 text-center text-red-500">
            {error}
          </div>
        ) : searchTerm.trim() !== "" ? (
          <div className="max-w-7xl mx-auto px-4 py-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-700">
              Search Results
            </h2>
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item, idx) => (
                  <motion.div
                    key={item._id || idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.08 }}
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
            ) : (
              <p className="text-gray-500">No matching dishes found</p>
            )}
          </div>
        ) : (
          <div className="max-w-7xl mx-auto px-4 py-8">
            {menuCategories.map((category) => {
              const categoryItems = groupedItems[category] || [];

              return (
                <div key={category} className="mb-12">
                  <div className="flex justify-between items-center mb-4 sm:mb-6 gap-3">
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
                      {category}
                    </h2>
                    <div className="hidden sm:flex gap-2">
                      <button
                        onClick={() => scroll(category, "left")}
                        className="bg-red-600 text-white p-2 rounded-full shadow-lg hover:bg-red-700 transition"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 19l-7-7 7-7"
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() => scroll(category, "right")}
                        className="bg-red-600 text-white p-2 rounded-full shadow-lg hover:bg-red-700 transition"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div
                    ref={scrollRefs[category]}
                    className="flex overflow-x-auto gap-4 sm:gap-6 pb-4 sm:pb-6 snap-x snap-mandatory"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                  >
                    {categoryItems.map((item, idx) => (
                      <motion.div
                        key={item._id || idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.08 }}
                        className="min-w-[84vw] sm:min-w-[320px] md:min-w-[350px] snap-center"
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

                  <div className="flex justify-center mt-2 sm:mt-4 gap-2">
                    {categoryItems.map((_, idx) => (
                      <div
                        key={idx}
                        className="w-2 h-2 rounded-full bg-gray-300"
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="bg-yellow-100 py-10 sm:py-12 mt-10 sm:mt-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3 sm:mb-4">
              Special Offers
            </h2>
            <p className="text-gray-600 mb-5 sm:mb-6 text-sm sm:text-base">
              Get 20% off on your first order!
            </p>
            <button className="bg-red-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-red-700 transition">
              Order Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Menu;

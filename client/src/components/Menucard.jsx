import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaEye } from "react-icons/fa";

const MenuCard = ({
  id,
  name,
  price,
  desc,
  description,
  img,
  image,
  isVeg,
  isSpicy,
  isChill,
  isSweet,
}) => {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-[#fffbff] rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-[#f1dabf] relative cursor-pointer flex flex-col min-h-[390px] sm:h-[430px]"
      onClick={() => navigate(`/product/${id || "1"}`)}
    >
      <div className="relative shrink-0">
        <img
          src={img || image}
          alt={name}
          loading="lazy"
          decoding="async"
          className="w-full h-44 sm:h-48 object-cover"
        />
        <div className="absolute top-2 right-2 flex gap-2">
          {isVeg && (
            <span className="bg-[#362417] text-[#f1dabf] px-2 py-1 rounded-full text-xs font-medium">
              🥬 Veg
            </span>
          )}
          {isSpicy && (
            <span className="bg-[#362417] text-[#f1dabf] px-2 py-1 rounded-full text-xs font-medium">
              🌶️ Spicy
            </span>
          )}
          {isChill && (
            <span className="bg-[#362417] text-[#f1dabf] px-2 py-1 rounded-full text-xs font-medium">
              ❄️ Chill
            </span>
          )}
          {isSweet && (
            <span className="bg-[#362417] text-[#f1dabf] px-2 py-1 rounded-full text-xs font-medium">
              🍭 Sweet
            </span>
          )}
        </div>
      </div>

      <div className="p-4 sm:p-6 flex flex-col flex-1 overflow-hidden">
        <div className="flex justify-between items-start gap-3 mb-2 min-h-[50px] sm:min-h-[56px]">
          <h3
            className="text-lg sm:text-xl font-semibold text-[#04030f] leading-6 overflow-hidden"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
            }}
          >
            {name}
          </h3>
          <span className="text-base sm:text-lg font-bold text-[#362417]">
            ₹{price}
          </span>
        </div>
        <p
          className="text-[#92817a] mb-4 overflow-hidden"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            minHeight: "72px",
          }}
        >
          {desc || description}
        </p>
        <div className="flex justify-end items-center gap-4 mt-auto">
          <button
            onClick={(e) => e.stopPropagation()}
            className="text-[#362417] hover:text-[#92817a] transition p-2"
            title="View details"
          >
            <FaEye className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => e.stopPropagation()}
            className="text-[#362417] hover:text-[#92817a] transition p-2"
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
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default MenuCard;

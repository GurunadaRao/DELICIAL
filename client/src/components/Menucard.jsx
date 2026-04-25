import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaEye } from "react-icons/fa";
import { ShoppingBag } from "lucide-react";
import { toast } from "react-hot-toast";
import axios from "../utils/axios";
import { getApiErrorMessage } from "../utils/apiError";
import { useAuthStore } from "../store/authStore";

const isMongoObjectId = (value) =>
  typeof value === "string" && /^[a-f\d]{24}$/i.test(value);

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
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const saveLocalCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const productId = id || name;
    const existingIndex = cart.findIndex(
      (item) => item.productId === productId,
    );

    if (existingIndex >= 0) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push({
        id: `cart_${Date.now()}`,
        productId,
        name,
        image: img || image,
        price,
        quantity: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
  };

  const handleAddToCart = async (e) => {
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.error("Please sign in to add items");
      navigate("/login");
      return;
    }

    if (isMongoObjectId(id)) {
      try {
        await axios.post("/cart/items", {
          productId: id,
          quantity: 1,
        });
      } catch (error) {
        const message = getApiErrorMessage(
          error,
          "Unable to sync cart to server. Saved locally.",
        );
        toast.error(message);
      }
    }

    saveLocalCart();
    toast.success(`${name} added to cart`);
  };

  return (
    <motion.div
      whileHover={{ y: -7 }}
      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-300 hover:border-red-200 hover:shadow-[0_18px_40px_rgba(0,0,0,0.14)] flex flex-col min-h-[410px] sm:h-[450px]"
      onClick={() => navigate(`/product/${id || "1"}`)}
    >
      <div className="relative shrink-0">
        <img
          src={img || image}
          alt={name}
          loading="lazy"
          decoding="async"
          className="h-48 sm:h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

        <div className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-black text-stone-900 shadow-sm">
          ₹{price}
        </div>

        <div className="absolute left-3 bottom-3 rounded-full border border-white/30 bg-black/35 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
          Signature Plate
        </div>

        <div className="absolute top-3 right-3 flex gap-2">
          {isVeg && (
            <span className="rounded-full border border-white/30 bg-white/15 px-2 py-1 text-xs font-semibold text-white backdrop-blur-sm">
              🥬 Veg
            </span>
          )}
          {isSpicy && (
            <span className="rounded-full border border-white/30 bg-white/15 px-2 py-1 text-xs font-semibold text-white backdrop-blur-sm">
              🌶️ Spicy
            </span>
          )}
          {isChill && (
            <span className="rounded-full border border-white/30 bg-white/15 px-2 py-1 text-xs font-semibold text-white backdrop-blur-sm">
              ❄️ Chill
            </span>
          )}
          {isSweet && (
            <span className="rounded-full border border-white/30 bg-white/15 px-2 py-1 text-xs font-semibold text-white backdrop-blur-sm">
              🍭 Sweet
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col overflow-hidden p-5 sm:p-6">
        <p className="text-[10px] uppercase tracking-[0.18em] text-red-600 font-semibold">
          Chef Curated
        </p>

        <div className="mt-2 flex items-start gap-3 mb-2 min-h-[50px] sm:min-h-[56px]">
          <h3
            className="overflow-hidden text-xl sm:text-2xl font-black text-stone-900 leading-7"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
            }}
          >
            {name}
          </h3>
        </div>

        <p
          className="mb-5 overflow-hidden text-stone-600"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            minHeight: "72px",
          }}
        >
          {desc || description}
        </p>

        <div className="mb-4 flex items-center gap-2 text-[11px] text-stone-500">
          <span className="rounded-full bg-stone-100 px-2.5 py-1 font-semibold text-stone-700">
            Freshly Prepared
          </span>
          <span className="rounded-full bg-stone-100 px-2.5 py-1 font-semibold text-stone-700">
            20-25 min
          </span>
        </div>

        <div className="mt-auto flex items-center gap-2.5">
          <button
            onClick={handleAddToCart}
            className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-white text-sm font-semibold hover:bg-red-700 transition"
          >
            <ShoppingBag size={15} /> Add to Cart
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/product/${id || "1"}`);
            }}
            className="rounded-xl border border-stone-300 bg-white p-2 text-stone-700 hover:border-red-300 hover:text-red-700 transition"
            title="View details"
          >
            <FaEye className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => e.stopPropagation()}
            className="rounded-xl border border-stone-300 bg-white p-2 text-stone-700 hover:border-red-300 hover:text-red-700 transition"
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

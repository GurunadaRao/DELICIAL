import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Eye,
  Heart,
  Leaf,
  Flame,
  Snowflake,
  Candy,
} from "lucide-react";
import { toast } from "react-hot-toast";
import axios from "../utils/axios";
import { getApiErrorMessage } from "../utils/apiError";
import { useAuthStore } from "../store/authStore";
import { getProductRouteId } from "../utils/productUtils";

// UI Components
import Card from "./ui/Card";
import Button from "./ui/Button";
import IconButton from "./ui/IconButton";
import Chip from "./ui/Chip";

void motion;

const isMongoObjectId = (value) =>
  typeof value === "string" && /^[a-f\d]{24}$/i.test(value);

const MenuCard = ({
  id,
  _id,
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
  const routeProductId = getProductRouteId({ id, _id, name });
  const cartProductId = _id || id || routeProductId;

  const saveLocalCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingIndex = cart.findIndex(
      (item) => item.productId === cartProductId,
    );

    if (existingIndex >= 0) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push({
        id: `cart_${Date.now()}`,
        productId: cartProductId,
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

    if (isMongoObjectId(cartProductId)) {
      try {
        await axios.post("/cart/items", {
          productId: cartProductId,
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
    <Card
      variant="elevated"
      className="group h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-2"
      onClick={() => routeProductId && navigate(`/product/${routeProductId}`)}
    >
      {/* Image Header */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={img || image}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

        {/* Price Badge */}
        <div className="absolute left-3 top-3 rounded-sm bg-surface/90 px-3 py-1.5 text-sm font-black text-on-surface shadow-1 backdrop-blur-md">
          ₹{price}
        </div>

        {/* Tags Overlay */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {isVeg && (
            <div
              className="flex h-8 w-8 items-center justify-center rounded-full bg-surface/90 text-emerald-600 shadow-1 backdrop-blur-md"
              title="Vegetarian"
            >
              <Leaf size={16} fill="currentColor" />
            </div>
          )}
          {isSpicy && (
            <div
              className="flex h-8 w-8 items-center justify-center rounded-full bg-surface/90 text-red-600 shadow-1 backdrop-blur-md"
              title="Spicy"
            >
              <Flame size={16} fill="currentColor" />
            </div>
          )}
        </div>
      </div>

      {/* Content Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between mb-1">
          <p className="text-[10px] uppercase tracking-[0.18em] text-primary font-bold">
            Chef's Choice
          </p>
          <div className="flex gap-1">
            {isChill && <Snowflake size={14} className="text-cyan-500" />}
            {isSweet && <Candy size={14} className="text-pink-500" />}
          </div>
        </div>

        <h3 className="text-xl font-bold text-on-surface line-clamp-1 mb-2">
          {name}
        </h3>

        <p className="text-sm text-on-surface-variant line-clamp-3 flex-1 mb-4">
          {desc || description}
        </p>

        {/* Action Row */}
        <div className="mt-auto flex items-center gap-2">
          <Button
            onClick={handleAddToCart}
            variant="filled"
            iconPrefix={ShoppingBag}
            className="flex-1 h-12" // Slightly shorter than main form buttons but still accessible
          >
            Add
          </Button>
          <IconButton
            icon={Eye}
            variant="tonal"
            onClick={(e) => {
              e.stopPropagation();
              if (routeProductId) {
                navigate(`/product/${routeProductId}`);
              }
            }}
            title="View Details"
          />
          <IconButton
            icon={Heart}
            variant="outlined"
            onClick={(e) => e.stopPropagation()}
            title="Wishlist"
          />
        </div>
      </div>
    </Card>
  );
};

export default MenuCard;

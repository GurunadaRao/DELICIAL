import Cart from "../../../models/cartModel.js";
import Product from "../../../models/productModel.js";
import { fail, ok } from "../../shared/utils/response.js";

const normalizeCart = (cartDoc) => ({
  items: (cartDoc?.items || []).map((item) => ({
    id: String(item._id),
    productId: String(item.productId),
    name: item.name,
    image: item.image,
    price: item.price,
    quantity: item.quantity,
  })),
});

const getOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ userId });
  if (!cart) {
    cart = await Cart.create({ userId, items: [] });
  }
  return cart;
};

export const getCart = async (req, res) => {
  try {
    const cart = await getOrCreateCart(req.user.id);
    return ok(res, normalizeCart(cart), 200);
  } catch (error) {
    return fail(
      res,
      "CART_FETCH_FAILED",
      error.message || "Unable to fetch cart",
      500,
    );
  }
};

export const addCartItem = async (req, res) => {
  const { productId, quantity = 1 } = req.body || {};

  if (!productId) {
    return fail(res, "INVALID_CART_PAYLOAD", "productId is required", 400);
  }

  const qty = Number(quantity);
  if (!Number.isFinite(qty) || qty < 1) {
    return fail(res, "INVALID_QUANTITY", "quantity must be at least 1", 400);
  }

  try {
    const product = await Product.findById(productId);
    if (!product) {
      return fail(res, "PRODUCT_NOT_FOUND", "Product not found", 404);
    }

    if (product.isAvailable === false) {
      return fail(
        res,
        "PRODUCT_UNAVAILABLE",
        "Product is currently unavailable",
        409,
      );
    }

    const cart = await getOrCreateCart(req.user.id);
    const existing = cart.items.find(
      (item) => String(item.productId) === String(product._id),
    );

    if (existing) {
      existing.quantity += qty;
    } else {
      cart.items.push({
        productId: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity: qty,
      });
    }

    await cart.save();
    return ok(res, normalizeCart(cart), 200);
  } catch (error) {
    return fail(
      res,
      "CART_ADD_FAILED",
      error.message || "Unable to add item",
      500,
    );
  }
};

export const updateCartItem = async (req, res) => {
  const { quantity } = req.body || {};
  const qty = Number(quantity);
  if (!Number.isFinite(qty) || qty < 1) {
    return fail(res, "INVALID_QUANTITY", "quantity must be at least 1", 400);
  }

  try {
    const cart = await getOrCreateCart(req.user.id);
    const item = cart.items.id(req.params.itemId);
    if (!item) {
      return fail(res, "CART_ITEM_NOT_FOUND", "Cart item not found", 404);
    }

    item.quantity = qty;
    await cart.save();
    return ok(res, normalizeCart(cart), 200);
  } catch (error) {
    return fail(
      res,
      "CART_UPDATE_FAILED",
      error.message || "Unable to update cart item",
      500,
    );
  }
};

export const removeCartItem = async (req, res) => {
  try {
    const cart = await getOrCreateCart(req.user.id);
    const item = cart.items.id(req.params.itemId);
    if (!item) {
      return fail(res, "CART_ITEM_NOT_FOUND", "Cart item not found", 404);
    }

    item.deleteOne();
    await cart.save();
    return ok(res, normalizeCart(cart), 200);
  } catch (error) {
    return fail(
      res,
      "CART_REMOVE_FAILED",
      error.message || "Unable to remove cart item",
      500,
    );
  }
};

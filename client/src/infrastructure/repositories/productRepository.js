import apiClient from "../http/apiClient";
import { productsData } from "../../data/products";

const toProductEntity = (item, index) => ({
  _id: item._id || item.id || String(index + 1),
  name: item.name,
  price: item.price,
  description: item.description,
  image: item.image,
  category: item.category,
  isVeg: item.isVeg,
  isSpicy: item.isSpicy,
  isChill: item.isChill,
  isSweet: item.isSweet,
  isFeatured: item.isFeatured ?? index < 6,
});

const localProducts = productsData.map(toProductEntity);
const useLocalFirst = import.meta.env.VITE_USE_LOCAL_PRODUCTS !== "false";

export const productRepository = {
  async getAll() {
    if (useLocalFirst) {
      return localProducts;
    }

    try {
      const response = await apiClient.get("/products");
      const products = response.data?.data || [];
      if (products.length > 0) {
        return products.map(toProductEntity);
      }
      return localProducts;
    } catch {
      return localProducts;
    }
  },

  async getFeatured(limit = 10) {
    if (useLocalFirst) {
      return localProducts.filter((item) => item.isFeatured).slice(0, limit);
    }

    try {
      const response = await apiClient.get(
        `/products?featured=true&limit=${limit}`,
      );
      const products = response.data?.data || [];
      if (products.length > 0) {
        return products.map(toProductEntity);
      }
    } catch {
      // Fallback below keeps UI functional.
    }

    return localProducts.filter((item) => item.isFeatured).slice(0, limit);
  },
};

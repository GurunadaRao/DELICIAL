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
  isAvailable: item.isAvailable ?? true,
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

  async getById(id) {
    const localProduct = localProducts.find(
      (item) => String(item._id) === String(id),
    );
    const localRelated = localProducts
      .filter(
        (item) =>
          item.category === localProduct?.category &&
          item._id !== localProduct?._id,
      )
      .slice(0, 4);

    if (useLocalFirst) {
      if (!localProduct) {
        return null;
      }

      return {
        product: localProduct,
        relatedProducts: localRelated,
      };
    }

    try {
      const response = await apiClient.get(`/products/${id}`);
      const payload = response.data?.data;

      if (!payload?.product) {
        return null;
      }

      return {
        product: toProductEntity(payload.product, 0),
        relatedProducts: (payload.relatedProducts || []).map((item, index) =>
          toProductEntity(item, index),
        ),
      };
    } catch {
      if (!localProduct) {
        return null;
      }

      return {
        product: localProduct,
        relatedProducts: localRelated,
      };
    }
  },
};

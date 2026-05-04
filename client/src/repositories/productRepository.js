import apiClient from "../utils/axios";
import { productsData } from "../data/products";
import { resolveProductImageUrl } from "../data/productImageMap";
import { slugifyProductName } from "../utils/productUtils";

const toProductEntity = (item, index) => ({
  _id:
    item._id ||
    item.id ||
    item.slug ||
    slugifyProductName(item.name) ||
    String(index + 1),
  slug: item.slug || slugifyProductName(item.name),
  name: item.name,
  price: item.price,
  originalPrice: item.originalPrice ?? null,
  description: item.description,
  longDescription: item.longDescription || "",
  image: resolveProductImageUrl(item.image),
  images: (item.images || []).map(resolveProductImageUrl),
  category: item.category,
  isVeg: item.isVeg,
  isSpicy: item.isSpicy,
  isChill: item.isChill,
  isSweet: item.isSweet,
  preparationTime: item.preparationTime || "",
  servingSize: item.servingSize || "",
  calories: item.calories || "",
  rating: item.rating ?? 0,
  reviewCount: item.reviewCount ?? 0,
  spiceLevel: item.spiceLevel || "",
  allergens: item.allergens || [],
  ingredients: item.ingredients || [],
  customization: item.customization || {
    spiceLevels: [],
    sides: [],
    extras: [],
  },
  reviews: item.reviews || [],
  isAvailable: item.isAvailable ?? true,
  isFeatured: item.isFeatured ?? index < 6,
});

const localProducts = productsData.map(toProductEntity);
const useLocalFirst = import.meta.env.VITE_USE_LOCAL_PRODUCTS === "true";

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
      (item) =>
        String(item._id) === String(id) ||
        String(item.slug) === String(id) ||
        String(item.id) === String(id),
    );
    const localRelated = localProducts
      .filter(
        (item) =>
          item.category === localProduct?.category &&
          String(item._id) !== String(localProduct?._id),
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

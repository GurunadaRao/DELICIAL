import { productRepository } from "../../infrastructure/repositories";

export const productService = {
  async getMenuProducts() {
    return productRepository.getAll();
  },

  async getFeaturedProducts(limit = 10) {
    return productRepository.getFeatured(limit);
  },

  async getProductDetails(id) {
    return productRepository.getById(id);
  },
};

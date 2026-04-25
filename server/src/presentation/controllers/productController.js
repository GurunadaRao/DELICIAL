import { productService } from "../../application/services/index.js";
import { fail, ok } from "../../shared/utils/response.js";

export const getProducts = async (req, res) => {
  try {
    const products = await productService.getProducts(req.query);
    return ok(res, products, 200);
  } catch (error) {
    console.error("❌ Error fetching products:", error);
    return fail(res, "PRODUCT_FETCH_FAILED", "Failed to fetch products", 500);
  }
};

export const getProductById = async (req, res) => {
  try {
    const data = await productService.getProductDetails(req.params.id);

    if (!data) {
      return fail(res, "PRODUCT_NOT_FOUND", "Product not found", 404);
    }

    return ok(res, data, 200);
  } catch (error) {
    console.error("❌ Error fetching product:", error);
    return fail(
      res,
      "PRODUCT_DETAILS_FETCH_FAILED",
      "Failed to fetch product",
      500,
    );
  }
};

import { productService } from "../../application/services/index.js";

export const getProducts = async (req, res) => {
  try {
    const products = await productService.getProducts(req.query);
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    console.error("❌ Error fetching products:", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to fetch products" });
  }
};

export const getProductById = async (req, res) => {
  try {
    const data = await productService.getProductDetails(req.params.id);

    if (!data) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("❌ Error fetching product:", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to fetch product" });
  }
};

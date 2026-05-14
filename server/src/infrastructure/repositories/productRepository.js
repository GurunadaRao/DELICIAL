import Product from "../../../models/productModel.js";
import mongoose from "mongoose";

export const productRepository = {
  find(query, options = {}) {
    const { sort = { createdAt: -1 }, limit } = options;
    const productsQuery = Product.find(query).sort(sort);

    if (Number.isFinite(limit) && limit > 0) {
      productsQuery.limit(limit);
    }

    return productsQuery;
  },

  findById(id) {
    const normalizedId = String(id || "").trim();

    if (!normalizedId) {
      return null;
    }

    const query = { slug: normalizedId };

    if (mongoose.Types.ObjectId.isValid(normalizedId)) {
      query.$or = [{ slug: normalizedId }, { _id: normalizedId }];
      delete query.slug;
    }

    return Product.findOne(query);
  },

  findRelated(productId, category, limit = 3) {
    return Product.find({
      _id: { $ne: productId },
      category,
      isAvailable: true,
    })
      .limit(limit)
      .sort({ rating: -1, createdAt: -1 });
  },

  /**
   * Performs a high-performance full-text search using MongoDB Atlas Search
   * @param {string} text - The search query
   * @param {Object} options - Search filters and limits
   */
  async search(text, options = {}) {
    const { limit = 20, category, isFeatured, isAvailable = true } = options;

    const pipeline = [
      {
        $search: {
          index: "product_search",
          compound: {
            must: [
              {
                text: {
                  query: text,
                  path: ["name", "description", "longDescription", "category"],
                  fuzzy: { maxEdits: 1, prefixLength: 2 },
                },
              },
            ],
            filter: [],
          },
        },
      },
    ];

    const compound = pipeline[0].$search.compound;

    // Filter by availability by default
    compound.filter.push({
      equals: {
        value: isAvailable,
        path: "isAvailable",
      },
    });

    // Optional category filter
    if (category) {
      compound.filter.push({
        text: {
          query: category,
          path: "category",
        },
      });
    }

    // Optional featured filter
    if (isFeatured !== undefined) {
      compound.filter.push({
        equals: {
          value: !!isFeatured,
          path: "isFeatured",
        },
      });
    }

    if (limit > 0) {
      pipeline.push({ $limit: limit });
    }

    // Add metadata for scoring if needed, but for now just return results
    return Product.aggregate(pipeline);
  },
};

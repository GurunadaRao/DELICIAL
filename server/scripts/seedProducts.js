import dotenv from "dotenv";
import mongoose from "mongoose";
import Product from "../models/productModel.js";
import { productsData } from "../../client/src/data/products.js";
import { resolveProductImageUrl } from "../../client/src/data/productImageMap.js";
import { slugifyProductName } from "../../client/src/utils/productUtils.js";

dotenv.config();

const seedProducts = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing in server environment");
    }

    await mongoose.connect(process.env.MONGO_URI);

    const docs = productsData.map((item, index) => ({
      name: item.name,
      slug: slugifyProductName(item.slug || item.name),
      price: item.price,
      originalPrice: item.originalPrice,
      description: item.description,
      longDescription: item.longDescription,
      image: resolveProductImageUrl(item.image),
      images: (item.images || []).map(resolveProductImageUrl),
      category: item.category,
      isVeg: item.isVeg,
      isSpicy: item.isSpicy,
      isChill: item.isChill,
      isSweet: item.isSweet,
      preparationTime: item.preparationTime,
      servingSize: item.servingSize,
      calories: item.calories,
      rating: item.rating,
      reviewCount: item.reviewCount,
      spiceLevel: item.spiceLevel,
      allergens: item.allergens,
      ingredients: item.ingredients,
      customization: item.customization,
      reviews: item.reviews,
      isFeatured: index < 6,
      isAvailable: item.isAvailable ?? true,
    }));

    const operations = docs.map((doc) => ({
      updateOne: {
        filter: { name: doc.name },
        update: { $set: doc },
        upsert: true,
      },
    }));

    await Product.bulkWrite(operations, { ordered: false });

    console.log(`✅ Sync complete. Upserted ${docs.length} products.`);
    process.exit(0);
  } catch (error) {
    console.error("❌ Product seeding failed:", error.message);
    process.exit(1);
  }
};

seedProducts();

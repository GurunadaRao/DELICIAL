import dotenv from "dotenv";
import mongoose from "mongoose";
import Product from "../models/productModel.js";
import { productsData } from "../../client/src/data/products.js";

dotenv.config();

const seedProducts = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing in server environment");
    }

    await mongoose.connect(process.env.MONGO_URI);

    const docs = productsData.map((item, index) => ({
      name: item.name,
      price: item.price,
      originalPrice: item.originalPrice,
      description: item.description,
      longDescription: item.longDescription,
      image: item.image,
      images: item.images,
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

    await Product.deleteMany({});
    await Product.insertMany(docs);

    console.log(`✅ Seed complete. Inserted ${docs.length} products.`);
    process.exit(0);
  } catch (error) {
    console.error("❌ Product seeding failed:", error.message);
    process.exit(1);
  }
};

seedProducts();

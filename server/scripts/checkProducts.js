import dotenv from "dotenv";
import mongoose from "mongoose";
import Product from "../models/productModel.js";

dotenv.config();

const checkProducts = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing in server environment");
    }

    await mongoose.connect(process.env.MONGO_URI);

    const totalProducts = await Product.countDocuments();
    const featuredProducts = await Product.countDocuments({ isFeatured: true });
    const sampleProducts = await Product.find({}, { name: 1, category: 1 })
      .limit(5)
      .lean();

    console.log(
      JSON.stringify(
        {
          totalProducts,
          featuredProducts,
          sampleProducts,
        },
        null,
        2,
      ),
    );

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Product check failed:", error.message);
    process.exit(1);
  }
};

checkProducts();

import mongoose from "mongoose";
import { logger } from "../utils/logger.js";

export const connectDb = async (mongoUri) => {
  await mongoose.connect(mongoUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  logger.info("MongoDB connected");
};

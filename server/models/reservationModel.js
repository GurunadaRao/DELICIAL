import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AuthUser",
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    guests: { type: Number, required: true, min: 1 },
    date: { type: String, required: true },
    time: { type: String, required: true },
    occasion: { type: String, default: "Casual Dining" },
    notes: { type: String, default: "" },
    status: {
      type: String,
      enum: ["Confirmed", "Cancelled"],
      default: "Confirmed",
    },
  },
  { timestamps: true },
);

reservationSchema.index({ userId: 1, createdAt: -1 });
reservationSchema.index({ date: 1, time: 1, status: 1 });

export default mongoose.models.Reservation ||
  mongoose.model("Reservation", reservationSchema);

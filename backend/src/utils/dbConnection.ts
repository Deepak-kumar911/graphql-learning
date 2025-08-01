import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
  try {
    const connect = await mongoose.connect(process.env.DB_URL || "");
    console.log("✅ Database connected:----------", connect.connection.host);
  } catch (error) {
    console.error("❌ Database connection failed:", error);
    throw new Error("Database connection failed");
  }
};


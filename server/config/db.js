import mongoose from "mongoose";

let isConnected = false;

export const connectDB = async () => {
  const uri = process.env.MONGO_URI || "mongodb://localhost:27017/pa_db";
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500,
    });
    isConnected = true;
    console.log(` MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.warn(`⚠️ MongoDB connection error: ${error.message}`);
    console.warn(` Running with in-memory / local fallback mode enabled so you can work immediately.`);
    isConnected = false;
    return false;
  }
};

export const getDbStatus = () => isConnected;

export default connectDB;
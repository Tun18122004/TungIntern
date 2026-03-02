import mongoose from 'mongoose';

const mongoURL = process.env.MONGO_URL || "mongodb://localhost:27017/dacn";

const connectDB = async () => {
  try {
    await mongoose.connect(mongoURL);
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

export default connectDB;

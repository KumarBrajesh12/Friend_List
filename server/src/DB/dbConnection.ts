import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();

const DB_URI = process.env.MONGO_DB_URI

const connectToDB = async () => {
  if (!DB_URI) {
    console.error('MongoDB URI is not defined. Please set the MONGO_DB_URI environment variable.');
    process.exit(1);
  }

  try {
    await mongoose.connect(DB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    } as Parameters<typeof mongoose.connect>[1]);
    console.log('Connected to MongoDB');
  } catch (error: any) {
    console.error('Error connecting to MongoDB:', error?.message);
    process.exit(1);
  }
};

export default connectToDB;

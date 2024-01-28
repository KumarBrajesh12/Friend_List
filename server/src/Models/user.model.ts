import mongoose, { Document, Schema } from "mongoose";

interface IUser {
  username: string;
  email: string;
  password: string;
  refreshToken: string | null; // Allow null for users without a refresh token
}

const userSchema = new Schema<IUser & Document>({
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  refreshToken: {
    type: String,
    default: null, // Set a default value of null for users without a refresh token
  },
});

const UserModel = mongoose.model<IUser & Document>("User", userSchema);

export default UserModel;

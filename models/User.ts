import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IUser extends Document {
  fullName: string;
  email: string;
  password: string;
  createdAt: Date;
  avatarUrl?: string;
  homeCity?: string;
  travelPreferences?: Record<string, string>;
  settings?: Record<string, string | boolean | number>;
}

const UserSchema = new Schema<IUser>(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },
    avatarUrl: { type: String, default: "" },
    homeCity: { type: String, default: "" },
    travelPreferences: { type: Schema.Types.Mixed, default: {} },
    settings: { type: Schema.Types.Mixed, default: {} },
  },
  {
    timestamps: true,
  }
);

export default models.User || model<IUser>("User", UserSchema);

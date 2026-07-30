import mongoose, { Schema, models, model } from "mongoose";

const ExpenseSchema = new Schema(
  {
    tripId: {
      type: Schema.Types.ObjectId,
      ref: "Trip",
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },
    paidBy: { type: String, default: "You", trim: true },
    splitWith: { type: [String], default: [] },
  },
  {
    timestamps: true,
  }
);

export default models.Expense ||
  model("Expense", ExpenseSchema);

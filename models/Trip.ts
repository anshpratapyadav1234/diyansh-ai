import mongoose, { Schema, models, model } from "mongoose";
const TripSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    destination: String,
    duration: String,
    budget: String,
    travelers: String,

    prompt: String,

    itinerary: String,
    
    imageUrl: {
  type: String,
  default: "",
},

mapsUrl: {
  type: String,
  default: "",
},

    structured: {
  type: Schema.Types.Mixed,
  default: {},
},
preferences: {
  type: Schema.Types.Mixed,
  default: {},
},
details: {
  type: Schema.Types.Mixed,
  default: {},
},
shareToken: {
  type: String,
  unique: true,
  sparse: true,
},
collaborators: {
  type: [{
    name: { type: String, required: true, trim: true },
    email: { type: String, default: "", trim: true, lowercase: true },
    role: { type: String, enum: ["Organizer", "Editor", "Viewer"], default: "Editor" },
  }],
  default: [],
},
votes: {
  type: [{
    option: { type: String, required: true, trim: true },
    voters: { type: [String], default: [] },
  }],
  default: [],
},
documents: {
  type: [{
    title: { type: String, required: true, trim: true },
    type: { type: String, default: "Other" },
    reference: { type: String, default: "" },
    holder: { type: String, default: "" },
  }],
  default: [],
},
    
  },
  {
    timestamps: true,
  }
);


export default models.Trip || model("Trip", TripSchema);

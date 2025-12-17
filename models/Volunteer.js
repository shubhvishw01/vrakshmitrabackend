import mongoose from "mongoose";

const volunteerSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    mobile: String,
    city: String,
    reason: String,
    profileImage: String,
    approved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Volunteer", volunteerSchema);

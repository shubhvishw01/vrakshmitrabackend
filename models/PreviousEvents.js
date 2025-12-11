import mongoose from "mongoose";

const previousEventSchema = new mongoose.Schema({
  place: { type:String, required:true },
  date: { type:String, required:true },
  desc: { type:String, required:true },
  image: { type:String },
}, { timestamps: true });

const PreviousEvents = mongoose.model("PreviousEvents", previousEventSchema);

export default PreviousEvents;
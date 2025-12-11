import mongoose from "mongoose";

const upcomingSchema = new mongoose.Schema({
  place: { type:String, required:true },
  date: { type:String, required:true },
  desc: { type:String, required:true },
}, { timestamps: true });



export default mongoose.model("UpcomingEvent", upcomingSchema);
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully");
  } catch (err) {
    console.log("MongoDB Error:", err);
  }
};

export default connectDB;


// shubhvishw01_db_user
// 6m4bAk9p7jtGnoTK
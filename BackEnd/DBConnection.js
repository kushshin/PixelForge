import mongoose from 'mongoose'

 const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error(err);
   console.log("MongoDB connecting failed")
  }
};

export default connectDB


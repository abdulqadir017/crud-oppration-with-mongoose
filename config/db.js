import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DBURL);
        console.log(" DB Connected");
    } catch (err) {
        console.log(" DB Error:", err.message);
        
    }
};

export default connectDB;
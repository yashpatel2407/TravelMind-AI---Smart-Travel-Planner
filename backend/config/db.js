import mongoose from "mongoose";

const connectDB = async () => {
    const primaryUri = process.env.MONGO_URI;
    const fallbackUri = "mongodb://127.0.0.1:27017/travelmind_ai";

    try {
        const conn = await mongoose.connect(primaryUri || fallbackUri, {
            serverSelectionTimeoutMS: 5000
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Primary Database Connection failed: ${error.message}`);
        
        if (primaryUri) {
            console.log(`Attempting fallback database connection to: ${fallbackUri}...`);
            try {
                const conn = await mongoose.connect(fallbackUri, {
                    serverSelectionTimeoutMS: 5000
                });
                console.log(`Fallback MongoDB Connected: ${conn.connection.host}`);
                return;
            } catch (fallbackErr) {
                console.error(`Fallback Database Connection failed: ${fallbackErr.message}`);
            }
        }
        
        console.error("CRITICAL: Failed to connect to both Primary and Fallback MongoDB instances. Exiting.");
        process.exit(1);
    }
};

export default connectDB;

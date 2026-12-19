import mongoose from 'mongoose';

export const connectDB = async () => {
    const mongoUri = process.env.MONGO_URI;

    try {
        await mongoose.connect(mongoUri);
        console.log(`Database connected: ${mongoUri}`);
    } catch (error) {
        console.error('Database connection failed:', error.message);
        process.exit(1);
    }
};

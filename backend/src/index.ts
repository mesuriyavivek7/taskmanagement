import express, { Application, Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';


dotenv.config();

// Initialize express app
const app: Application = express();
const PORT = process.env.PORT || 8020;



// MongoDB connection
const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO!);
    console.log("Connected to MongoDB successfully");
  } catch (err) {
    throw err;
  }
};

mongoose.connection.on("connected", () => {
  console.log("MongoDB connected successfully");
});


mongoose.connection.on("disconnected", () => {
  console.log("MongoDB disconnected");
});



// Middleware
app.use(cors());
app.use(express.json());



// Test route
app.get('/', (req: Request, res: Response) => {
  res.send('API is running...');
});




//Error handling middleware
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  const status = err.status || 500;
  const message = err.message || 'Something went wrong!';
  res.status(status).json({
    success: false,
    status,
    message,
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
});


app.listen(PORT, () => {
  connectDb();
  console.log(`Server running on http://localhost:${PORT}`);
});
import express from "express";
import dotenv from "dotenv"
import cors from "cors";
import morgan from "morgan";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
// import postRoutes from "./routes/postRoutes.js";
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

//Routes
app.use("/api/auth", authRoutes);
// app.use("/api/posts", postRoutes);

//Error Handling
app.use(notFound);
app.use(errorHandler);

export default app;
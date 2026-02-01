import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import doctorRoutes from "./routes/doctorAuth.route.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/doctors", doctorRoutes);

// Default
app.get("/", (req, res) => {
  res.json({ message: "Doctor API Running..." });
});

// Global Error Handler
app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on PORT ${PORT}`));



import express from "express";
import connectDB from "./config/db.js";
import userRoutes from "./routes/RegisterRoutes.js";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));

connectDB();

app.use("/", userRoutes);

app.listen(5000, () => {
  console.log("Server running on 5000");
});
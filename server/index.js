import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.js";
import commentRoutes from "./routes/comments.js";

const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use("/auth", authRoutes);
app.use("/comments", commentRoutes);

app.get("/", (req, res) => res.send("Server is Running"));

app.listen(4000, () => console.log("Server running on port 4000"));

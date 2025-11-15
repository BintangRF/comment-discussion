import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { db } from "../db.js";

const router = express.Router();
const SECRET_KEY = "your_secret_key";

/* SIGNUP */
router.post("/signup", async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password)
    return res.status(400).json({ error: "Missing fields" });

  const hashed = await bcrypt.hash(password, 10);

  try {
    const [result] = await db.query(
      "INSERT INTO users (username, email, password) VALUES (?,?,?)",
      [username, email, hashed]
    );
    res.json({ message: "User created", userId: result.insertId });
  } catch (err) {
    res.status(400).json({ error: "Username or email already exists" });
  }
});

/* SIGNIN */
router.post("/signin", async (req, res) => {
  const { email, password } = req.body;
  const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
  const user = rows[0];
  if (!user)
    return res.status(400).json({ error: "Invalid email or password" });

  const match = await bcrypt.compare(password, user.password);
  if (!match)
    return res.status(400).json({ error: "Invalid email or password" });

  const token = jwt.sign(
    { id: user.id, username: user.username, avatar: user.avatar },
    SECRET_KEY,
    { expiresIn: "1h" }
  );

  res.cookie("token", token, {
    httpOnly: true,
    secure: false,
    maxAge: 3600000,
  });
  res.json({
    message: "Logged in",
    username: user.username,
    avatar: user.avatar,
  });
});

/* SIGNOUT */
router.post("/signout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
});

/* USER INFO */
router.get("/me", async (req, res) => {
  const token = req.cookies.token;
  if (!token) return res.json({ user: null });

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    res.json({ user: decoded });
  } catch {
    res.json({ user: null });
  }
});

export default router;

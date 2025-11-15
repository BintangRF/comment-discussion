import express from "express";
import { db } from "../db.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

/* GET COMMENTS (flat list) */
router.get("/", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM comments ORDER BY date ASC");
  res.json(rows);
});

/* POST COMMENT / REPLY */
router.post("/", authMiddleware, async (req, res) => {
  const { text, parentId } = req.body;

  const [result] = await db.query(
    "INSERT INTO comments (author, avatar, text, parentId) VALUES (?,?,?,?)",
    [
      req.user.username,
      req.user.avatar || "/avatar.png",
      text,
      parentId || null,
    ]
  );

  const [newComment] = await db.query("SELECT * FROM comments WHERE id = ?", [
    result.insertId,
  ]);
  res.json(newComment[0]);
});

export default router;

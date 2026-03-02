import express from "express";
import posts from "../models/Post.js";
import users from "../models/User.js";
import reports from "../models/Report.js"; // ⬅️ thêm model báo cáo

const router = express.Router();

// 📊 Thống kê bài viết
router.get("/posts", async (req, res) => {
  try {
    const { start, end } = req.query;
    const filter = {};

    if (start || end) {
      filter.createdAt = {};
      if (start) filter.createdAt.$gte = new Date(start);
      if (end) {
        const endDate = new Date(end);
        endDate.setDate(endDate.getDate() + 1);
        filter.createdAt.$lt = endDate;
      }
    }

    const count = await posts.countDocuments(filter);
    res.json({ count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi thống kê bài viết" });
  }
});

// 👥 Thống kê người dùng
router.get("/users", async (req, res) => {
  try {
    const { start, end } = req.query;
    const filter = {};

    if (start || end) {
      filter.createdAt = {};
      if (start) filter.createdAt.$gte = new Date(start);
      if (end) {
        const endDate = new Date(end);
        endDate.setDate(endDate.getDate() + 1);
        filter.createdAt.$lt = endDate;
      }
    }

    const count = await users.countDocuments(filter);
    res.json({ count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi thống kê người dùng" });
  }
});

// 🚨 Thống kê báo cáo
router.get("/reports", async (req, res) => {
  try {
    const { start, end } = req.query;
    const filter = {};

    if (start || end) {
      filter.createdAt = {};
      if (start) filter.createdAt.$gte = new Date(start);
      if (end) {
        const endDate = new Date(end);
        endDate.setDate(endDate.getDate() + 1);
        filter.createdAt.$lt = endDate;
      }
    }

    const count = await reports.countDocuments(filter);
    res.json({ count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi thống kê báo cáo" });
  }
});

export default router;

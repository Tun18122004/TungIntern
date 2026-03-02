
import posts from '../models/Post.js';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
// routes/posts.js
export const getPosts = async (req, res) => {
  try {
    const postsAll = await posts.find().populate("userId", "name avatar").populate("userParentId", "name avatar").sort({ createdAt: -1 }); // ↓ newest first
    res.json(postsAll);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// Tạo bài đăng mới (với upload ảnh)
// Tạo bài đăng mới (với upload ảnh + video)
export const createPost = async (req, res) => {
  try {
    const { description, price, nameProduct, location, categoryId, userId } = req.body;

    const images = req.files?.images || [];
    const video = req.files?.video?.[0];

    if (images.length === 0 && !video) {
      return res.status(400).json({ message: "Cần đăng ít nhất 1 ảnh hoặc 1 video!" });
    }

    const imagePaths = images.map(file => `/uploads/posts/${file.filename}`);
    const videoPath = video ? `/uploads/posts/${video.filename}` : null;

    const newPost = new posts({
      description,
      price,
      nameProduct,
      location,
      categoryId,
      userId,
      images: imagePaths,
      video: videoPath,
      approve: false,
    });

    await newPost.save();
    res.status(201).json(newPost);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi khi tạo bài đăng" });
  }
};



// Tạo bài đăng mới (với upload ảnh)
export const createSharePost =  async (req, res) => {
  try {
    const { description, price, categoryId, userId, userParentId, postParentId,descriptionChild, images, approve } = req.body;

    const newPost = new posts({
      description,
      price,
      categoryId,
      userId,
      userParentId,
      postParentId,
      descriptionChild,
      images,
      approve: false,
    });

    await newPost.save();
    res.status(201).json(newPost);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi tạo bài đăng' });
  }
};

export const getUserPosts = async (req, res) => {
  try {
    const postsUser = await posts.find({ userId: req.params.userId }).populate("userId", "name avatar").populate("userParentId", "name avatar").sort({ createdAt: -1 });
    res.json(postsUser);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getPostId = async (req, res) => {
  try {
    const post = await posts.findById(req.params.id).populate("userId", "name avatar").populate("userParentId", "name avatar");
    if (!post) return res.status(404).json({ message: "Bài đăng không tồn tại" });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const reportPost = async (req, res) => {
  const postId = req.params.id;
  try {
    const post = await posts.findByIdAndUpdate(postId, { report: true , image: '/uploads/posts/error.png', description: 'Quản trị viên đã xóa bài viết này vì đã thấy hành vi vi phạm.'}, { new: true });
    // TODO: nếu user đang login, xóa token trong DB / blacklist JWT
    res.json({ message: `Bài viết ${postId} đã duyệt`, post });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export const approvePort = async (req, res) => {
  const postId = req.params.id;
  try {
    const post = await posts.findByIdAndUpdate(postId, { approve: true }, { new: true });
    // TODO: nếu user đang login, xóa token trong DB / blacklist JWT
    res.json({ message: `Bài viết ${postId} đã duyệt`, post });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export const putPost = async (req, res) => {
  try {
    const postId = req.params.id;

    // Lấy dữ liệu text
    const { content, price, location, categoryId, removeImages } = req.body;

    // Lấy ảnh mới
    const newImages = req.files ? req.files.map(f => "/uploads/posts/" + f.filename) : [];

    // Lấy bài viết cũ
    const post = await posts.findById(postId);
    if (!post) return res.status(404).json({ message: "Không tìm thấy bài viết!" });

    // Xoá ảnh cũ nếu client gửi danh sách removeImages
    let finalImages = [...post.images];

    if (removeImages) {
      const toRemove = JSON.parse(removeImages);
      toRemove.forEach(img => {
        const filePath = path.join(process.cwd(), "uploads/posts", img.replace("/uploads/posts/", ""));
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath); // xoá file
      });

      finalImages = finalImages.filter(img => !toRemove.includes(img));
    }

    // Thêm ảnh mới
    finalImages.push(...newImages);

    // Cập nhật DB
    const updated = await posts.findByIdAndUpdate(
      postId,
      {
        content,
        price,
        location,
        categoryId,
        images: finalImages,
        updatedAt: new Date(),
      },
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    console.error("Lỗi update:", error);
    res.status(500).json({ message: "Lỗi server!" });
  }
};

export const deletePost = async (req, res) => {
  try {
    const post = await posts.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Bài viết không tồn tại" });
    }

    await posts.findByIdAndDelete(req.params.id);

    res.json({ message: "Đã xóa bài viết thành công" });
  } catch (err) {
    res.status(500).json({ message: "Lỗi server khi xóa bài", error: err.message });
  }
};



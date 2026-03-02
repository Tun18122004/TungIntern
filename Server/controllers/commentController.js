import comment from '../models/Comment.js';

export const createComment =  async (req, res) => {
  try {
    const { content, postId, userId, parentId, likes } = req.body;
    if (!content) return res.status(400).json({ message: "Thiếu nội dung bình luận" });

    const newComment = new comment({
        content,
        postId,
        userId,
        parentId: parentId || null,
        likes: Number(likes) || 0,
    });

    await newComment.save();
    res.status(201).json(newComment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi tạo bình luận' });
  }
};

export const createReplyComment =  async (req, res) => {
  try {
    const { content, postId, userId, parentId, likes } = req.body;
    if (!content) return res.status(400).json({ message: "Thiếu nội dung bình luận" });

    const newComment = new comment({
        content,
        postId,
        userId,
        parentId: parentId || null,
        likes: Number(likes) || 0,
    });

    await newComment.save();
    res.status(201).json(newComment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi tạo bình luận' });
  }
};

export const getComment =  async (req, res) => {
  try {
     const commentsAll = await comment.find({postId: req.params.postId, parentId: null}).populate("userId", "name avatar").sort({ createdAt: -1 }); // ↓ newest first
        res.json(commentsAll); 
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi lấy bình luận' });
  }
};

export const getCommentAll =  async (req, res) => {
  try {
     const commentsAll = await comment.find({postId: req.params.postId}).populate("userId", "name avatar").sort({ createdAt: -1 }); // ↓ newest first
        res.json(commentsAll); 
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi lấy bình luận' });
  }
};

export const getCommentReply =  async (req, res) => {
  try {
     const commentsAll = await comment.find({parentId: req.params.parentId}).populate("userId", "name avatar").sort({ createdAt: -1 }); // ↓ newest first
        res.json(commentsAll); 
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi lấy bình luận' });
  }
};
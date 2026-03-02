import save_posts from '../models/Save.js';

export const createSavePost =  async (req, res) => {
  try {
    const {postId, description, userId, images, user } = req.body;

    const newSavePost = new save_posts({
      postId,
      description,
      userId,
      images,
      user
    });

    await newSavePost.save();
    res.status(201).json(newSavePost);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi lưu bài viết' });
  }
};

export const getSavePost =  async (req, res) => {
  try {
    const postSave = await save_posts.find({user: req.params.id}).populate("userId", "name avatar");
        if (!postSave) return res.status(404).json({ message: "Bài đăng không tồn tại" });
        res.json(postSave);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi lấy bài đăng' });
  }
};
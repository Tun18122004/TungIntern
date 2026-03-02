import express from 'express';
import { createPost, getPostId, getPosts, getUserPosts, createSharePost, reportPost, approvePort, deletePost, putPost } from '../controllers/postController.js';
import { uploadPostImages } from '../config/multerPost.js';
const router = express.Router();

// API Bài đăng
router.post('/',uploadPostImages.fields([
    { name: 'images', maxCount: 10 },
    { name: 'video', maxCount: 1 }
  ]), createPost);
router.post('/share', createSharePost);

router.get('/', getPosts);

router.get('/user/:userId', getUserPosts);

router.get('/:id', getPostId);

router.patch('/report/:id', reportPost)

router.patch('/approve/:id', approvePort)

router.put("/:id", uploadPostImages.array("images", 10), putPost);

router.delete("/:id", deletePost);


export default router;
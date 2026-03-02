import express from 'express';
import { createComment, getComment, getCommentAll,createReplyComment, getCommentReply } from '../controllers/commentController.js';

const router = express.Router();

router.post('/', createComment);
router.post('/reply', createReplyComment);
router.get('/:postId', getComment);
router.get('/all/:postId', getCommentAll);
router.get('/reply/:parentId', getCommentReply);

export default router;
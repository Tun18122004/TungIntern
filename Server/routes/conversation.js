import express from 'express';
import { getAllMembers, createConversation, getInfoChat } from '../controllers/conversationController.js';

const router = express.Router();

router.get('/:userId', getAllMembers);
router.get('/chat/:id', getInfoChat);
router.post('/', createConversation);

export default router;
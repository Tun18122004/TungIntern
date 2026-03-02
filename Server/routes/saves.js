import express from 'express';
import { createSavePost, getSavePost } from '../controllers/saveController.js';

const router = express.Router();

router.post('/', createSavePost);
router.get('/:id', getSavePost);

export default router;
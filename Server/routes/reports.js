import express from 'express';
import { createReportPost, getReport, getReportPost, approvePost } from '../controllers/reportController.js';

const router = express.Router();

router.post('/', createReportPost);
router.get('/:id', getReportPost);
router.get('/', getReport);
router.patch('/post/:id', approvePost)

export default router;
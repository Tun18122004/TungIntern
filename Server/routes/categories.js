import express from 'express';
import {
  getCategories,
  getCategoriesId,
  createCategory,
  updateCategory,
  deleteCategory
} from '../controllers/categoryController.js';

const router = express.Router();

router.get('/', getCategories);         // Lấy tất cả
router.get('/:id', getCategoriesId);    // Lấy theo ID
router.post('/', createCategory);       // Thêm
router.put('/:id', updateCategory);     // Sửa
router.delete('/:id', deleteCategory);  // Xóa

export default router;

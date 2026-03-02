import express from 'express';
import { getUsers, register, login, getUserById, lockUser, openUser, putUser } from '../controllers/userController.js';
import { upload } from '../config/multer.js';
import { uploadAvatar } from '../controllers/userController.js';
const router = express.Router();

// API Người dùng
router.get('/', getUsers);
router.get('/:id', getUserById);
router.post('/register', register);
router.post('/login', login);
router.post('/:id/avatar', upload.single('avatar'), uploadAvatar);
router.patch('/:id/lock', lockUser);
router.patch('/:id/open', openUser);
router.put('/:id', putUser);

export default router;
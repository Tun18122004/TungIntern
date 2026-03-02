import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadDir = path.join(__dirname, '../uploads/posts');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  },
});

// const fileFilter = (req, file, cb) => {
//   const allowed = [
//     // ảnh
//     'image/jpeg', 'image/png', 'image/jpg', 'image/webp',
//     // video
//     'video/mp4', 'video/webm', 'video/quicktime'
//   ];

//   if (allowed.includes(file.mimetype)) cb(null, true);
//   else cb(new Error('Chỉ chấp nhận ảnh hoặc video!'), false);
// };

const fileFilter = (req, file, cb) => {
  // console.log('Upload file:', file.originalname, file.mimetype); // debug
  if (
    file.mimetype.startsWith('image/') ||
    file.mimetype.startsWith('video/') ||
    file.mimetype === 'application/octet-stream' // thêm dòng này
  ) {
    cb(null, true);
  } else {
    cb(new Error('Chỉ chấp nhận ảnh hoặc video!'), false);
  }
};



// Cho phép nhiều ảnh
export const uploadPostImages = multer({ storage, fileFilter });

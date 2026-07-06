import express from 'express';
import multer from 'multer';
import { getAllPosts, getPostById, createPost, updatePost, deletePost } from '../controllers/postController';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ storage });

router.get('/', getAllPosts);
router.get('/:id', getPostById);
router.post('/', authMiddleware, upload.single('coverImage'), createPost);
router.put('/:id', authMiddleware, upload.single('coverImage'), updatePost);
router.delete('/:id', authMiddleware, deletePost);

export default router;
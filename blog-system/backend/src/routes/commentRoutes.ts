import express from 'express';
import { getCommentsByPost, createComment, deleteComment } from '../controllers/commentController';
import { authMiddleware } from '../middleware/auth';

const router = express.Router({ mergeParams: true });

router.get('/', getCommentsByPost);
router.post('/', authMiddleware, createComment);
router.delete('/:commentId', authMiddleware, deleteComment);

export default router;
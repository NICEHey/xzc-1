import express from 'express';
import { getAllTags, createTag } from '../controllers/tagController';

const router = express.Router();

router.get('/', getAllTags);
router.post('/', createTag);

export default router;
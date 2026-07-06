import { Request, Response } from 'express';
import Comment from '../models/Comment';
import Post from '../models/Post';

interface AuthRequest extends Request {
  user?: any;
}

export const getCommentsByPost = async (req: Request, res: Response) => {
  try {
    const comments = await Comment.find({ post: req.params.id })
      .populate('author', 'username')
      .sort({ createdAt: -1 });

    res.status(200).json({
      code: 200,
      message: 'success',
      data: { comments }
    });
  } catch (error: any) {
    res.status(500).json({
      code: 500,
      message: error.message,
      data: null
    });
  }
};

export const createComment = async (req: AuthRequest, res: Response) => {
  try {
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({
        code: 400,
        message: 'Comment content is required',
        data: null
      });
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        code: 404,
        message: 'Post not found',
        data: null
      });
    }

    const comment = new Comment({
      content,
      author: req.user._id,
      post: req.params.id
    });

    await comment.save();
    await comment.populate('author', 'username');

    res.status(201).json({
      code: 201,
      message: 'Comment created successfully',
      data: { comment }
    });
  } catch (error: any) {
    res.status(500).json({
      code: 500,
      message: error.message,
      data: null
    });
  }
};

export const deleteComment = async (req: AuthRequest, res: Response) => {
  try {
    const comment = await Comment.findById(req.params.commentId);

    if (!comment) {
      return res.status(404).json({
        code: 404,
        message: 'Comment not found',
        data: null
      });
    }

    if (comment.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        code: 403,
        message: 'Not authorized to delete this comment',
        data: null
      });
    }

    await Comment.findByIdAndDelete(req.params.commentId);

    res.status(200).json({
      code: 200,
      message: 'Comment deleted successfully',
      data: null
    });
  } catch (error: any) {
    res.status(500).json({
      code: 500,
      message: error.message,
      data: null
    });
  }
};
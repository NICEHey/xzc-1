import { Request, Response } from 'express';
import Post from '../models/Post';
import Comment from '../models/Comment';
import { updateTagCount } from './tagController';

interface AuthRequest extends Request {
  user?: any;
}

export const getAllPosts = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const tag = req.query.tag as string;
    const sort = req.query.sort as string || 'desc';

    const query: any = { published: true };
    
    if (tag) {
      query.tags = tag;
    }

    const posts = await Post.find(query)
      .populate('author', 'username')
      .sort({ createdAt: sort === 'desc' ? -1 : 1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Post.countDocuments(query);

    res.status(200).json({
      code: 200,
      message: 'success',
      data: {
        posts,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error: any) {
    res.status(500).json({
      code: 500,
      message: error.message,
      data: null
    });
  }
};

export const getPostById = async (req: Request, res: Response) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'username');

    if (!post) {
      return res.status(404).json({
        code: 404,
        message: 'Post not found',
        data: null
      });
    }

    res.status(200).json({
      code: 200,
      message: 'success',
      data: { post }
    });
  } catch (error: any) {
    res.status(500).json({
      code: 500,
      message: error.message,
      data: null
    });
  }
};

export const createPost = async (req: AuthRequest, res: Response) => {
  try {
    const { title, summary, content, tags, published } = req.body;
    const coverImage = req.file ? `/uploads/${req.file.filename}` : '';

    if (!title || !summary || !content) {
      return res.status(400).json({
        code: 400,
        message: 'Title, summary and content are required',
        data: null
      });
    }

    const post = new Post({
      title,
      summary,
      content,
      coverImage,
      tags: tags || [],
      author: req.user._id,
      published: published !== undefined ? published : true
    });

    await post.save();
    await updateTagCount(post.tags, true);
    await post.populate('author', 'username');

    res.status(201).json({
      code: 201,
      message: 'Post created successfully',
      data: { post }
    });
  } catch (error: any) {
    res.status(500).json({
      code: 500,
      message: error.message,
      data: null
    });
  }
};

export const updatePost = async (req: AuthRequest, res: Response) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        code: 404,
        message: 'Post not found',
        data: null
      });
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        code: 403,
        message: 'Not authorized to update this post',
        data: null
      });
    }

    const oldTags = post.tags;
    const newTags = (req.body.tags as string[]) || [];

    await updateTagCount(oldTags, false);

    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        coverImage: req.file ? `/uploads/${req.file.filename}` : post.coverImage
      },
      { new: true }
    ).populate('author', 'username');

    await updateTagCount(newTags, true);

    res.status(200).json({
      code: 200,
      message: 'Post updated successfully',
      data: { post: updatedPost }
    });
  } catch (error: any) {
    res.status(500).json({
      code: 500,
      message: error.message,
      data: null
    });
  }
};

export const deletePost = async (req: AuthRequest, res: Response) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        code: 404,
        message: 'Post not found',
        data: null
      });
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        code: 403,
        message: 'Not authorized to delete this post',
        data: null
      });
    }

    await updateTagCount(post.tags, false);
    await Comment.deleteMany({ post: req.params.id });
    await Post.findByIdAndDelete(req.params.id);

    res.status(200).json({
      code: 200,
      message: 'Post deleted successfully',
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
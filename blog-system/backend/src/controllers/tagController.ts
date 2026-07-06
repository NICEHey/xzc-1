import { Request, Response } from 'express';
import Tag from '../models/Tag';

export const getAllTags = async (req: Request, res: Response) => {
  try {
    const tags = await Tag.find().sort({ count: -1 });
    
    res.status(200).json({
      code: 200,
      message: 'success',
      data: { tags }
    });
  } catch (error: any) {
    res.status(500).json({
      code: 500,
      message: error.message,
      data: null
    });
  }
};

export const createTag = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        code: 400,
        message: 'Tag name is required',
        data: null
      });
    }

    const existingTag = await Tag.findOne({ name: name.toLowerCase() });

    if (existingTag) {
      return res.status(400).json({
        code: 400,
        message: 'Tag already exists',
        data: null
      });
    }

    const tag = new Tag({
      name: name.toLowerCase(),
      count: 0
    });

    await tag.save();

    res.status(201).json({
      code: 201,
      message: 'Tag created successfully',
      data: { tag }
    });
  } catch (error: any) {
    res.status(500).json({
      code: 500,
      message: error.message,
      data: null
    });
  }
};

export const updateTagCount = async (tagNames: string[], increment: boolean) => {
  try {
    const update = increment ? { $inc: { count: 1 } } : { $inc: { count: -1 } };
    
    for (const name of tagNames) {
      await Tag.findOneAndUpdate(
        { name: name.toLowerCase() },
        update,
        { upsert: true }
      );
    }
  } catch (error) {
    console.error('Error updating tag count:', error);
  }
};
import mongoose, { Document, Schema } from 'mongoose';

export interface IPost extends Document {
  title: string;
  summary: string;
  content: string;
  coverImage: string;
  tags: string[];
  author: Schema.Types.ObjectId;
  published: boolean;
  createdAt: Date;
}

const PostSchema: Schema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  summary: {
    type: String,
    required: true,
    trim: true,
    maxlength: 500
  },
  content: {
    type: String,
    required: true
  },
  coverImage: {
    type: String,
    default: ''
  },
  tags: {
    type: [String],
    default: []
  },
  author: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  published: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model<IPost>('Post', PostSchema);
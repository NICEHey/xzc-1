import mongoose, { Document, Schema } from 'mongoose';

export interface ITag extends Document {
  name: string;
  count: number;
}

const TagSchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  count: {
    type: Number,
    default: 0
  }
});

export default mongoose.model<ITag>('Tag', TagSchema);
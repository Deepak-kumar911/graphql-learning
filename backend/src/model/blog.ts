import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema({
   img: String,
   title: String,
   heading: String,
   content: String,
   userId: {
      ref: 'user',
      type: mongoose.Schema.Types.ObjectId
   },
   isActive: { type: Boolean, default: true },
}, { timestamps: true });

export const Blog = mongoose.model('blog', blogSchema);

import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
   img: String,
   name: String,
   email: String,
   phone: String,
   password: String,
   address: String,
   city: String,
   isActive: { type: Boolean, default: true },
}, { timestamps: true });

export const User = mongoose.model('user', userSchema);

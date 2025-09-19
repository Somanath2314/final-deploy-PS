import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  _id: string;
  email: string;
  password: string;
  role: 'refugee' | 'ngo';
  uniqueId: string; // Country-based unique ID like IN123456
  country: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['refugee', 'ngo'],
    required: true
  },
  uniqueId: {
    type: String,
    required: true,
    unique: true
  },
  country: {
    type: String,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
}); 

export const User = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

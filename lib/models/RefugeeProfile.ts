import mongoose, { Document, Schema } from 'mongoose';

export interface IRefugeeProfile extends Document {
  _id: string;
  userId: string;
  firstName: string;
  lastName: string;
  phone?: string;
  address?: string;
  languages: string[];
  governmentId?: string; // Aadhar, SSN, etc.
  governmentIdType?: string; // Type of ID based on country
  createdAt: Date;
  updatedAt: Date;
}

const RefugeeProfileSchema = new Schema<IRefugeeProfile>({
  userId: {
    type: String,
    required: true,
    ref: 'User'
  },
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    trim: true
  },
  address: {
    type: String,
    trim: true
  },
  languages: [{
    type: String,
    trim: true
  }],
  governmentId: {
    type: String,
    trim: true
  },
  governmentIdType: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Index for faster queries
RefugeeProfileSchema.index({ userId: 1 });
RefugeeProfileSchema.index({ governmentId: 1 });

export const RefugeeProfile = mongoose.models.RefugeeProfile || mongoose.model<IRefugeeProfile>('RefugeeProfile', RefugeeProfileSchema);

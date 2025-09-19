import mongoose, { Document, Schema } from 'mongoose';

export interface INGOProfile extends Document {
  _id: string;
  userId: string;
  organizationName: string;
  contactPersonPhone?: string;
  address?: string;
  servicesOffered: string[];
  specializations: string[];
  // Location coordinates for mapping
  latitude?: number;
  longitude?: number;
  createdAt: Date;
  updatedAt: Date;
}

const NGOProfileSchema = new Schema<INGOProfile>({
  userId: {
    type: String,
    required: true,
    ref: 'User'
  },
  organizationName: {
    type: String,
    required: true,
    trim: true
  },
  contactPersonPhone: {
    type: String,
    trim: true
  },
  address: {
    type: String,
    trim: true
  },
  servicesOffered: [{
    type: String,
    trim: true
  }],
  specializations: [{
    type: String,
    trim: true
  }],
  latitude: {
    type: Number,
    min: -90,
    max: 90
  },
  longitude: {
    type: Number,
    min: -180,
    max: 180
  }
}, {
  timestamps: true
});

// Index for faster queries
NGOProfileSchema.index({ userId: 1 });
NGOProfileSchema.index({ organizationName: 1 });

export const NGOProfile = mongoose.models.NGOProfile || mongoose.model<INGOProfile>('NGOProfile', NGOProfileSchema);

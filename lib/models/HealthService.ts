import mongoose, { Document, Schema } from 'mongoose';

export interface IHealthService extends Document {
  _id: string;
  name: string;
  type: 'ngo' | 'hospital' | 'clinic' | 'dental' | 'pharmacy' | 'mental-health';
  address: string;
  latitude: number;
  longitude: number;
  phone?: string;
  email?: string;
  website?: string;
  hoursOfOperation: {
    [key: string]: string; // e.g., "Monday": "9:00 AM - 6:00 PM"
  };
  languagesSpoken: string[];
  servicesOffered: string[];
  rating: number;
  waitTime?: number; // in minutes
  distance?: string; // calculated distance
  availability: string;
  createdAt: Date;
  updatedAt: Date;
}

const HealthServiceSchema = new Schema<IHealthService>({
  name: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    enum: ['ngo', 'hospital', 'clinic', 'dental', 'pharmacy', 'mental-health'],
    required: true
  },
  address: {
    type: String,
    required: true,
    trim: true
  },
  latitude: {
    type: Number,
    required: true
  },
  longitude: {
    type: Number,
    required: true
  },
  phone: {
    type: String,
    trim: true
  },
  email: {
    type: String,
    trim: true,
    lowercase: true
  },
  website: {
    type: String,
    trim: true
  },
  hoursOfOperation: {
    type: Map,
    of: String
  },
  languagesSpoken: [{
    type: String,
    trim: true
  }],
  servicesOffered: [{
    type: String,
    trim: true
  }],
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  waitTime: {
    type: Number,
    min: 0
  },
  distance: {
    type: String,
    trim: true
  },
  availability: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true
});

// Index for geospatial queries
HealthServiceSchema.index({ latitude: 1, longitude: 1 });
HealthServiceSchema.index({ type: 1 });
HealthServiceSchema.index({ name: 1 });

export const HealthService = mongoose.models.HealthService || mongoose.model<IHealthService>('HealthService', HealthServiceSchema);

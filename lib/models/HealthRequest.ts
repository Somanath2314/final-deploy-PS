import mongoose, { Document, Schema } from 'mongoose';

export interface IHealthRequest extends Document {
  _id: string;
  refugeeId: string;
  symptoms: string[];
  severity: 'mild' | 'moderate' | 'severe' | 'emergency';
  description?: string;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  language: string;
  status: 'pending' | 'assigned' | 'in_progress' | 'resolved' | 'cancelled';
  assignedNGOId?: string;
  duration?: string;
  intensity?: string;
  additionalInfo?: string;
  createdAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
}

const HealthRequestSchema = new Schema<IHealthRequest>({
  refugeeId: {
    type: String,
    required: true,
    ref: 'User'
  },
  symptoms: [{
    type: String,
    required: true,
    trim: true
  }],
  severity: {
    type: String,
    enum: ['mild', 'moderate', 'severe', 'emergency'],
    required: true
  },
  description: {
    type: String,
    trim: true
  },
  location: {
    latitude: {
      type: Number,
      required: true
    },
    longitude: {
      type: Number,
      required: true
    },
    address: {
      type: String,
      required: true
    }
  },
  language: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'assigned', 'in_progress', 'resolved', 'cancelled'],
    default: 'pending'
  },
  assignedNGOId: {
    type: String,
    ref: 'User'
  },
  duration: {
    type: String,
    trim: true
  },
  intensity: {
    type: String,
    trim: true
  },
  additionalInfo: {
    type: String,
    trim: true
  },
  resolvedAt: {
    type: Date
  }
}, {
  timestamps: true
});

// Index for faster queries
HealthRequestSchema.index({ refugeeId: 1 });
HealthRequestSchema.index({ status: 1 });
HealthRequestSchema.index({ severity: 1 });
HealthRequestSchema.index({ assignedNGOId: 1 });
HealthRequestSchema.index({ createdAt: -1 });

export const HealthRequest = mongoose.models.HealthRequest || mongoose.model<IHealthRequest>('HealthRequest', HealthRequestSchema);

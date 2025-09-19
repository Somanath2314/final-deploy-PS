import mongoose, { Document, Schema } from 'mongoose';

export type AppointmentStatus = 'new' | 'in_progress' | 'resolved' | 'cancelled';

export interface IAppointment extends Document {
  _id: string;
  reportId: string;
  reportUrl: string;
  patientName: string;
  patientPhone?: string;
  ngoId?: string;
  ngoName?: string;
  doctorPhone?: string;
  status: AppointmentStatus;
  medications: string[];
  location?: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const AppointmentSchema = new Schema<IAppointment>({
  reportId: { type: String, required: true },
  reportUrl: { type: String, required: true },
  patientName: { type: String, required: true, trim: true },
  patientPhone: { type: String, trim: true },
  ngoId: { type: String, index: true },
  ngoName: { type: String, trim: true },
  doctorPhone: { type: String, trim: true },
  status: { type: String, enum: ['new', 'in_progress', 'resolved', 'cancelled'], default: 'new', index: true },
  medications: { type: [String], default: [] },
  location: {
    latitude: Number,
    longitude: Number,
    address: String
  }
}, {
  timestamps: true
});

AppointmentSchema.index({ createdAt: -1 });

export const Appointment = mongoose.models.Appointment || mongoose.model<IAppointment>('Appointment', AppointmentSchema);



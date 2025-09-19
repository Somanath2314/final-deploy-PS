import mongoose, { Document, Schema } from 'mongoose';

export interface IMedicalReport extends Document {
  _id: string;
  userId: string;
  reportId: string; // Human-readable ID like "20", "90"
  doctorName?: string;
  reportType: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IReportEntry extends Document {
  _id: string;
  reportId: string;
  title: string;
  description: string;
  prescription?: string;
  vitalSigns: {
    temperature?: string;
    bloodPressure?: string;
    heartRate?: string;
    oxygenSaturation?: string;
  };
  woundImages: string[];
  scannedImages: string[];
  doctorName?: string;
  createdAt: Date;
}

const MedicalReportSchema = new Schema<IMedicalReport>({
  userId: {
    type: String,
    required: true,
    ref: 'User'
  },
  reportId: {
    type: String,
    required: true,
    unique: true
  },
  doctorName: {
    type: String,
    trim: true
  },
  reportType: {
    type: String,
    required: true,
    default: 'general'
  }
}, {
  timestamps: true
});

const ReportEntrySchema = new Schema<IReportEntry>({
  reportId: {
    type: String,
    required: true,
    ref: 'MedicalReport'
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  prescription: {
    type: String,
    trim: true
  },
  vitalSigns: {
    temperature: String,
    bloodPressure: String,
    heartRate: String,
    oxygenSaturation: String
  },
  woundImages: [String],
  scannedImages: [String],
  doctorName: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Indexes
MedicalReportSchema.index({ userId: 1 });
MedicalReportSchema.index({ reportId: 1 });
ReportEntrySchema.index({ reportId: 1 });

export const MedicalReport = mongoose.models.MedicalReport || mongoose.model<IMedicalReport>('MedicalReport', MedicalReportSchema);
export const ReportEntry = mongoose.models.ReportEntry || mongoose.model<IReportEntry>('ReportEntry', ReportEntrySchema);

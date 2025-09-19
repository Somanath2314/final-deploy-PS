import mongoose, { Document, Schema } from 'mongoose';

export interface IChatSession extends Document {
  _id: string;
  userId: string;
  language: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IChatMessage extends Document {
  _id: string;
  sessionId: string;
  role: 'user' | 'assistant';
  content: string;
  images: string[];
  isEmergency: boolean;
  createdAt: Date;
}

const ChatSessionSchema = new Schema<IChatSession>({
  userId: {
    type: String,
    required: true,
    ref: 'User'
  },
  language: {
    type: String,
    required: true,
    default: 'en'
  }
}, {
  timestamps: true
});

const ChatMessageSchema = new Schema<IChatMessage>({
  sessionId: {
    type: String,
    required: true,
    ref: 'ChatSession'
  },
  role: {
    type: String,
    enum: ['user', 'assistant'],
    required: true
  },
  content: {
    type: String,
    required: true
  },
  images: [String],
  isEmergency: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Indexes
ChatSessionSchema.index({ userId: 1 });
ChatMessageSchema.index({ sessionId: 1 });
ChatMessageSchema.index({ createdAt: -1 });

export const ChatSession = mongoose.models.ChatSession || mongoose.model<IChatSession>('ChatSession', ChatSessionSchema);
export const ChatMessage = mongoose.models.ChatMessage || mongoose.model<IChatMessage>('ChatMessage', ChatMessageSchema);

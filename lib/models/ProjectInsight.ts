import mongoose, { Schema, Document } from 'mongoose';

export interface IProjectInsight extends Document {
  projectId: mongoose.Types.ObjectId;
  type: 'growth' | 'usage' | 'performance' | 'security';
  title: string;
  value: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
  updatedAt: Date;
}

const ProjectInsightSchema: Schema = new Schema(
  {
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
    type: { 
      type: String, 
      enum: ['growth', 'usage', 'performance', 'security'], 
      required: true 
    },
    title: { type: String, required: true },
    value: { type: String, required: true },
    description: { type: String, required: true },
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  },
  { timestamps: true }
);

export default mongoose.models.ProjectInsight || mongoose.model<IProjectInsight>('ProjectInsight', ProjectInsightSchema);

import mongoose, { Schema, Document } from 'mongoose';

export interface IDashboardWidget {
  id: string;
  type: 'stat' | 'chart' | 'recent_activity' | 'integrations_status' | 'custom_html';
  title: string;
  width: '1/4' | '1/3' | '1/2' | '2/3' | 'full';
  config: any;
}

export interface IDashboardSection {
  id: string;
  title: string;
  widgets: IDashboardWidget[];
}

export interface IDashboardConfig extends Document {
  projectId: mongoose.Types.ObjectId;
  sections: IDashboardSection[];
  createdAt: Date;
  updatedAt: Date;
}

const WidgetSchema = new Schema({
  id: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['stat', 'chart', 'recent_activity', 'integrations_status', 'custom_html'], 
    required: true 
  },
  title: { type: String, required: true },
  width: { 
    type: String, 
    enum: ['1/4', '1/3', '1/2', '2/3', 'full'], 
    default: '1/3' 
  },
  config: { type: Schema.Types.Mixed },
});

const SectionSchema = new Schema({
  id: { type: String, required: true },
  title: { type: String, required: true },
  widgets: [WidgetSchema],
});

const DashboardConfigSchema: Schema = new Schema(
  {
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true, unique: true },
    sections: [SectionSchema],
  },
  { timestamps: true }
);

export default mongoose.models.DashboardConfig || mongoose.model<IDashboardConfig>('DashboardConfig', DashboardConfigSchema);

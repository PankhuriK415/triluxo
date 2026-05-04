import mongoose, { Schema, Document } from 'mongoose';

export interface IProductInstance extends Document {
  projectId: mongoose.Types.ObjectId;
  name: string;
  productType: 'AI Sales Assistant' | 'Customer Support' | 'Market Research';
  createdAt: Date;
  updatedAt: Date;
}

const ProductInstanceSchema: Schema = new Schema(
  {
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
    name: { type: String, required: true },
    productType: { 
      type: String, 
      enum: ['AI Sales Assistant', 'Customer Support', 'Market Research'], 
      required: true 
    },
  },
  { timestamps: true }
);

export default mongoose.models.ProductInstance || mongoose.model<IProductInstance>('ProductInstance', ProductInstanceSchema);

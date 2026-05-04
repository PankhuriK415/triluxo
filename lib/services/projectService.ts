import connectDB from '../db/mongodb';
import Project from '../models/Project';
import DashboardConfig from '../models/DashboardConfig';
import ProductInstance from '../models/ProductInstance';

export const getProjectBySlug = async (slug: string) => {
  await connectDB();
  return Project.findOne({ slug }).lean();
};

export const getProjectDashboardConfig = async (projectId: string) => {
  await connectDB();
  return DashboardConfig.findOne({ projectId }).lean();
};

export const getProjectProductInstances = async (projectId: string) => {
  await connectDB();
  return ProductInstance.find({ projectId }).lean();
};

export const updateDashboardConfig = async (projectId: string, sections: any) => {
  await connectDB();
  return DashboardConfig.findOneAndUpdate(
    { projectId },
    { sections },
    { upsert: true, new: true }
  );
};

export const toggleIntegration = async (projectId: string, integration: 'shopify' | 'crm', value: boolean) => {
  await connectDB();
  const update = { [`integrations.${integration}`]: value };
  return Project.findByIdAndUpdate(projectId, update, { new: true });
};

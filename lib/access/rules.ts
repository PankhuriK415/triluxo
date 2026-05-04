import { IUser } from '../models/User';

export const canAccessProject = (user: IUser, projectId: string) => {
  if (user.role === 'admin') return true;
  return user.projectIds.some(id => id.toString() === projectId);
};

export const canAccessAdminDashboard = (user: IUser) => {
  return user.role === 'admin';
};

export const canManageProject = (user: IUser, projectId: string) => {
  return user.role === 'admin' && user.projectIds.some(id => id.toString() === projectId);
};

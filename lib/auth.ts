import { IUser } from './models/User';
import connectDB from './db/mongodb';
import User from './models/User';

export const getCurrentUser = async (): Promise<IUser | null> => {
  await connectDB();
  // For demo purposes, we'll return a seeded admin user or the first user found.
  // In a real app, this would check cookies/sessions.
  let user = await User.findOne({ role: 'admin' });
  if (!user) {
    user = await User.findOne();
  }
  return user;
};

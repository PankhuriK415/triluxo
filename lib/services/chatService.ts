import connectDB from '../db/mongodb';
import Conversation from '../models/Conversation';
import Message from '../models/Message';
import Project from '../models/Project';
import { generateAIResponse } from './aiService';

export const getConversations = async (projectId: string, productInstanceId: string) => {
  await connectDB();
  return Conversation.find({ projectId, productInstanceId }).sort({ updatedAt: -1 }).lean();
};

export const getMessages = async (conversationId: string) => {
  await connectDB();
  return Message.find({ conversationId }).sort({ createdAt: 1 }).lean();
};

export const createConversation = async (data: { projectId: string, productInstanceId: string, userId: string, title?: string }) => {
  await connectDB();
  return Conversation.create(data);
};

export const sendMessage = async (conversationId: string, content: string, userId: string) => {
  await connectDB();
  
  // 1. Get conversation and project info
  const conversation = await Conversation.findById(conversationId);
  if (!conversation) throw new Error('Conversation not found');
  
  const project = await Project.findById(conversation.projectId);
  if (!project) throw new Error('Project not found');

  // 2. Save user message
  const userMessage = await Message.create({
    conversationId,
    role: 'user',
    content,
  });

  // 3. Get history for AI
  const history = await Message.find({ conversationId }).sort({ createdAt: 1 }).limit(10);
  const aiHistory = history.map(m => ({ role: m.role, content: m.content }));

  // 4. Call AI Service (controlled flow)
  const aiResponse = await generateAIResponse(content, aiHistory, project.integrations);

  // 5. Save assistant message
  const assistantMessage = await Message.create({
    conversationId,
    role: 'assistant',
    content: aiResponse.content,
    steps: aiResponse.steps,
  });

  // Update conversation timestamp
  await Conversation.findByIdAndUpdate(conversationId, { updatedAt: new Date() });

  return {
    userMessage,
    assistantMessage
  };
};

import { z } from 'zod';

export const CreateProjectSchema = z.object({
  name: z.string().min(3).max(50),
  slug: z.string().min(3).max(50),
  integrations: z.object({
    shopify: z.boolean().optional(),
    crm: z.boolean().optional(),
  }).optional(),
});

export const CreateConversationSchema = z.object({
  projectId: z.string(),
  productInstanceId: z.string(),
  userId: z.string().optional(),
  title: z.string().optional(),
});

export const SendMessageSchema = z.object({
  conversationId: z.string(),
  content: z.string().min(1),
  role: z.enum(['user', 'assistant']),
});

export const DashboardConfigSchema = z.object({
  sections: z.array(z.object({
    id: z.string(),
    title: z.string(),
    widgets: z.array(z.object({
      id: z.string(),
      type: z.enum(['stat', 'chart', 'recent_activity', 'integrations_status', 'custom_html']),
      title: z.string(),
      width: z.enum(['1/4', '1/3', '1/2', '2/3', 'full']),
      config: z.any().optional(),
    })),
  })),
});

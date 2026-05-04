import { NextResponse } from 'next/server';
import connectDB from '@/lib/db/mongodb';
import Project from '@/lib/models/Project';
import Conversation from '@/lib/models/Conversation';
import Message from '@/lib/models/Message';
import ProjectInsight from '@/lib/models/ProjectInsight';
import { getCurrentUser } from '@/lib/auth';
import { canAccessAdminDashboard } from '@/lib/access/rules';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const user = await getCurrentUser();
    
    if (!user || !canAccessAdminDashboard(user)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const project = await Project.findOne({ slug });
    if (!project) return NextResponse.json({ error: 'Not Found' }, { status: 404 });

    const [convCount, msgCount, insights, recentChats] = await Promise.all([
      Conversation.countDocuments({ projectId: project._id }),
      Message.countDocuments({ 
        conversationId: { 
          $in: (await Conversation.find({ projectId: project._id }).select('_id')).map(c => c._id) 
        } 
      }),
      ProjectInsight.find({ projectId: project._id }).lean(),
      Conversation.find({ projectId: project._id }).sort({ updatedAt: -1 }).limit(5).lean()
    ]);

    return NextResponse.json({
      stats: {
        conversations: convCount,
        messages: msgCount,
        users: project.projectIds?.length || 1,
        accuracy: '98.2%'
      },
      integrations: project.integrations,
      insights,
      recentChats
    });
  } catch (error) {
    console.error('Stats API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import { getConversations, createConversation } from '@/lib/services/chatService';
import { getCurrentUser } from '@/lib/auth';
import { CreateConversationSchema } from '@/lib/schemas';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const projectId = searchParams.get('projectId');
  const instanceId = searchParams.get('instanceId');

  if (!projectId || !instanceId) {
    return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
  }

  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const conversations = await getConversations(projectId, instanceId);
    return NextResponse.json(conversations);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validated = CreateConversationSchema.parse(body);
    
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const conversation = await createConversation({
      ...validated,
      userId: user._id.toString(),
    });

    return NextResponse.json(conversation);
  } catch (error) {
    if (error instanceof Error && 'name' in error && error.name === 'ZodError') {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import { getMessages, sendMessage } from '@/lib/services/chatService';
import { getCurrentUser } from '@/lib/auth';
import { SendMessageSchema } from '@/lib/schemas';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const conversationId = searchParams.get('conversationId');

  if (!conversationId) {
    return NextResponse.json({ error: 'Missing conversationId' }, { status: 400 });
  }

  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const messages = await getMessages(conversationId);
    return NextResponse.json(messages);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validated = SendMessageSchema.parse(body);
    
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const result = await sendMessage(validated.conversationId, validated.content, user._id.toString());
    return NextResponse.json(result);
  } catch (error) {
    console.error("Message API Error:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

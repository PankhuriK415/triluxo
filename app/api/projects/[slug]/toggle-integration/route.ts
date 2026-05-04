import { NextResponse } from 'next/server';
import connectDB from '@/lib/db/mongodb';
import Project from '@/lib/models/Project';
import { getCurrentUser } from '@/lib/auth';
import { canManageProject } from '@/lib/access/rules';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const { shopify, crm } = await request.json();
    const user = await getCurrentUser();
    
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await connectDB();
    const project = await Project.findOne({ slug });
    if (!project) return NextResponse.json({ error: 'Not Found' }, { status: 404 });

    if (!canManageProject(user, project._id.toString())) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    project.integrations.shopify = !!shopify;
    project.integrations.crm = !!crm;
    await project.save();

    return NextResponse.json({ success: true, integrations: project.integrations });
  } catch (error) {
    console.error('Toggle Integration API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

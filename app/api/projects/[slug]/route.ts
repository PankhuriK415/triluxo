import { NextResponse } from 'next/server';
import { getProjectBySlug, getProjectProductInstances } from '@/lib/services/projectService';
import { getCurrentUser } from '@/lib/auth';
import { canAccessProject } from '@/lib/access/rules';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const project = await getProjectBySlug(slug);
    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    if (!canAccessProject(user, project._id.toString())) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const instances = await getProjectProductInstances(project._id.toString());

    return NextResponse.json({ project, instances });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

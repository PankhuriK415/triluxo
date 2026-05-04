import { NextResponse } from 'next/server';
import { getProjectBySlug, getProjectDashboardConfig } from '@/lib/services/projectService';
import { getCurrentUser } from '@/lib/auth';
import { canAccessAdminDashboard } from '@/lib/access/rules';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const user = await getCurrentUser();
    
    // Only admins can access dashboard config
    if (!user || !canAccessAdminDashboard(user)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const project = await getProjectBySlug(slug);
    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    const config = await getProjectDashboardConfig(project._id.toString());
    
    return NextResponse.json(config || { sections: [] });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

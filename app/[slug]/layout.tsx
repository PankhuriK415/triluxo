'use client';

import Sidebar from "@/components/Sidebar";
import { useParams } from "next/navigation";

export default function ProjectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const params = useParams();
  const slug = params.slug as string;

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <Sidebar projectSlug={slug} />
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {children}
      </main>
    </div>
  );
}

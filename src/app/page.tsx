import { Suspense } from "react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Course } from "@/types/database";
import DashboardShell from "@/components/dashboard/DashboardShell";
import { DashboardSkeleton } from "@/components/ui/SkeletonLoader";

// Force dynamic rendering — always fetch fresh data from Supabase
export const dynamic = "force-dynamic";
export const revalidate = 0;

async function getCourses(): Promise<Course[]> {
  try {
    const supabase = createServerSupabaseClient();

    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      console.error("Error fetching courses:", error);
      return [];
    }

    return data || [];
  } catch (err) {
    console.error("Supabase connection error:", err);
    return [];
  }
}

async function DashboardContent() {
  const courses = await getCourses();

  return <DashboardShell courses={courses} />;
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}

export function SkeletonCard({ className = '' }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-2xl border border-white/[0.05] bg-white/[0.02] ${className}`}
    >
      <div className="p-6 space-y-4">
        <div className="h-4 w-1/3 rounded-lg bg-white/[0.06]" />
        <div className="h-3 w-2/3 rounded-lg bg-white/[0.04]" />
        <div className="h-3 w-1/2 rounded-lg bg-white/[0.04]" />
        <div className="mt-4 h-2 w-full rounded-full bg-white/[0.06]" />
      </div>
    </div>
  );
}

export function SkeletonHero() {
  return (
    <div className="animate-pulse rounded-2xl border border-white/[0.05] bg-white/[0.02] col-span-full lg:col-span-2">
      <div className="p-8 space-y-6">
        <div className="h-8 w-2/3 rounded-lg bg-white/[0.06]" />
        <div className="h-4 w-1/2 rounded-lg bg-white/[0.04]" />
        <div className="flex gap-3 mt-4">
          <div className="h-10 w-10 rounded-xl bg-white/[0.06]" />
          <div className="h-10 w-10 rounded-xl bg-white/[0.06]" />
          <div className="h-10 w-10 rounded-xl bg-white/[0.06]" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonActivity() {
  return (
    <div className="animate-pulse rounded-2xl border border-white/[0.05] bg-white/[0.02] col-span-full">
      <div className="p-6 space-y-4">
        <div className="h-4 w-1/4 rounded-lg bg-white/[0.06]" />
        <div className="grid grid-cols-12 gap-1 mt-4">
          {Array.from({ length: 84 }).map((_, i) => (
            <div key={i} className="aspect-square rounded-sm bg-white/[0.04]" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <SkeletonHero />
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonActivity />
    </div>
  );
}

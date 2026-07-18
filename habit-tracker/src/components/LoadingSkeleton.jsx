export default function LoadingSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-fadeIn">
      <div className="h-8 w-48 rounded-lg bg-ink-100 animate-pulse mb-6" />
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-8">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="h-24 rounded-xl bg-ink-100 animate-pulse" />
        ))}
      </div>
      <div className="h-10 w-full rounded-xl bg-ink-100 animate-pulse mb-3" />
      <div className="space-y-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-12 w-full rounded-lg bg-ink-100 animate-pulse" />
        ))}
      </div>
    </div>
  );
}

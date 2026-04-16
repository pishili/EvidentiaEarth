export default function ReportSkeleton() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-10 animate-pulse">
      <div className="h-4 w-24 bg-slate-800 rounded mb-8" />
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-4">
          <div className="h-8 w-64 bg-slate-800 rounded-lg" />
          <div className="h-4 w-40 bg-slate-800/60 rounded" />
          <div className="h-20 bg-slate-800/40 rounded-2xl mt-6" />
        </div>
        <div className="w-56 h-48 bg-slate-800/40 rounded-2xl mx-auto" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-64 bg-slate-800/40 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

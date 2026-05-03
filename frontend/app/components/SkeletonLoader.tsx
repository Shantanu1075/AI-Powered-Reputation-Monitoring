'use client';

export default function SkeletonLoader() {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
        <div className="flex items-center justify-between gap-4">
          <div className="h-4 w-48 rounded-full bg-slate-200 skeleton" />
          <div className="h-4 w-28 rounded-full bg-slate-200 skeleton" />
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-28 rounded-lg bg-secondary p-4">
            <div className="h-3 w-24 rounded-full bg-slate-200 skeleton" />
            <div className="mt-4 h-8 w-32 rounded-full bg-slate-200 skeleton" />
            <div className="mt-3 h-3 w-20 rounded-full bg-slate-200 skeleton" />
          </div>
        ))}
      </div>

      <div className="grid gap-3 lg:grid-cols-[180px_1fr]">
        <div className="h-56 rounded-xl border border-[#E5E7EB] bg-white p-5">
          <div className="mx-auto h-24 w-24 rounded-full bg-slate-200 skeleton" />
        </div>
        <div className="h-56 rounded-xl border border-[#E5E7EB] bg-white p-5">
          <div className="h-4 w-52 rounded-full bg-slate-200 skeleton" />
          <div className="mt-4 h-24 rounded-xl bg-slate-200 skeleton" />
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        {Array.from({ length: 2 }).map((_, index) => (
          <div key={index} className="h-44 rounded-xl border border-[#E5E7EB] bg-white p-5">
            <div className="h-4 w-32 rounded-full bg-slate-200 skeleton" />
            <div className="mt-4 flex flex-wrap gap-2">
              {Array.from({ length: 3 }).map((_, pillIndex) => (
                <div key={pillIndex} className="h-8 w-20 rounded-full bg-slate-200 skeleton" />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
        <div className="h-4 w-48 rounded-full bg-slate-200 skeleton" />
        <div className="mt-4 space-y-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="mt-2 h-2.5 w-2.5 rounded-full bg-slate-200 skeleton" />
              <div className="h-4 w-full rounded-full bg-slate-200 skeleton" />
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="h-4 w-24 rounded-full bg-slate-200 skeleton" />
          <div className="flex gap-2">
            <div className="h-8 w-20 rounded-full bg-slate-200 skeleton" />
            <div className="h-8 w-20 rounded-full bg-slate-200 skeleton" />
          </div>
        </div>
        {Array.from({ length: 2 }).map((_, index) => (
          <div key={index} className="rounded-xl border border-[#E5E7EB] bg-white p-4">
            <div className="h-4 w-40 rounded-full bg-slate-200 skeleton" />
            <div className="mt-3 h-4 w-full rounded-full bg-slate-200 skeleton" />
            <div className="mt-3 h-4 w-3/4 rounded-full bg-slate-200 skeleton" />
          </div>
        ))}
      </div>
    </div>
  );
}

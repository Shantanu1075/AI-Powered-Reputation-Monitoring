'use client';

interface RecommendationsProps {
  recommendations: string[];
}

export default function Recommendations({ recommendations }: RecommendationsProps) {
  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
      <p className="text-[11px] uppercase tracking-[0.04em] text-slate-500">Recommendations for business</p>
      <div className="mt-4 space-y-3">
        {recommendations.length ? (
          recommendations.map((item, index) => (
            <div key={`${item}-${index}`} className="flex gap-3 border-b border-[#E5E7EB] pb-3 last:border-b-0 last:pb-0">
              <span className="mt-[5px] h-1.5 w-1.5 rounded-full bg-primary" />
              <p className="text-[13px] leading-6 text-slate-600">{item}</p>
            </div>
          ))
        ) : (
          <p className="text-[13px] leading-6 text-slate-500">No recommendations available.</p>
        )}
      </div>
    </div>
  );
}

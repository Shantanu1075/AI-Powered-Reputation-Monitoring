'use client';

interface Analysis {
  top_compliments: string[];
  top_complaints: string[];
  positive_summary: string;
  negative_summary: string;
}

interface ComplimentsComplaintsRowProps {
  analysis: Analysis;
}

export default function ComplimentsComplaintsRow({ analysis }: ComplimentsComplaintsRowProps) {
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
        <p className="text-[11px] uppercase tracking-[0.04em] text-slate-500">Top compliments</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {analysis.top_compliments.length ? (
            analysis.top_compliments.map((item) => (
              <span key={item} className="rounded-lg bg-green-light px-2 py-1 text-[11px] font-medium text-green-dark">
                {item}
              </span>
            ))
          ) : (
            <span className="text-[13px] text-slate-500">No compliments found</span>
          )}
        </div>
        <div className="my-4 h-px bg-slate-200" />
        <p className="text-[11px] uppercase tracking-[0.04em] text-slate-500">Positive summary</p>
        <p className="mt-2 text-[12px] leading-6 text-slate-600">{analysis.positive_summary || 'No positive summary available.'}</p>
      </div>

      <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
        <p className="text-[11px] uppercase tracking-[0.04em] text-slate-500">Top complaints</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {analysis.top_complaints.length ? (
            analysis.top_complaints.map((item) => (
              <span key={item} className="rounded-lg bg-red-light px-2 py-1 text-[11px] font-medium text-red-dark">
                {item}
              </span>
            ))
          ) : (
            <span className="text-[13px] text-slate-500">No complaints found</span>
          )}
        </div>
        <div className="my-4 h-px bg-slate-200" />
        <p className="text-[11px] uppercase tracking-[0.04em] text-slate-500">Negative summary</p>
        <p className="mt-2 text-[12px] leading-6 text-slate-600">{analysis.negative_summary || 'No negative summary available.'}</p>
      </div>
    </div>
  );
}

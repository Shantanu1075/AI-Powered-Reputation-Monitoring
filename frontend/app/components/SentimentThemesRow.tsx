'use client';

interface Analysis {
  sentiment: string;
  sentiment_score: number;
  key_themes: string[];
}

interface SentimentThemesRowProps {
  analysis: Analysis;
}

export default function SentimentThemesRow({ analysis }: SentimentThemesRowProps) {
  const score = Math.min(100, Math.max(0, analysis.sentiment_score));
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
        <p className="text-[11px] uppercase tracking-[0.04em] text-slate-500">Sentiment</p>
        <p className="mt-3 text-[22px] font-medium text-primary">{analysis.sentiment.charAt(0).toUpperCase() + analysis.sentiment.slice(1)}</p>
        <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-[#E5E7EB]">
          <div className="h-full rounded-full bg-primary" style={{ width: `${score}%` }} />
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
          <span>0</span>
          <span className="text-primary font-medium">{score} / 100</span>
          <span>100</span>
        </div>
      </div>

      <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
        <p className="text-[11px] uppercase tracking-[0.04em] text-slate-500">Key themes</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {analysis.key_themes.length ? (
            analysis.key_themes.map((theme) => (
              <span key={theme} className="rounded-lg bg-purple-light px-2 py-1 text-[11px] font-medium text-purple-dark">
                {theme}
              </span>
            ))
          ) : (
            <span className="text-[13px] text-slate-500">No themes available</span>
          )}
        </div>
      </div>
    </div>
  );
}

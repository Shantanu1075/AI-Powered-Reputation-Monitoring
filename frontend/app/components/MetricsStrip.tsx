import { renderStars } from '../lib/utils';

interface DashboardMetrics {
  total_reviews: number;
  average_rating: number;
  reviews_fetched: number;
  reviews_analyzed_by_ai: number;
  source_breakdown: Record<string, number>;
  cache_hit: boolean;
}

interface MetricsStripProps {
  metrics: DashboardMetrics;
  sentimentScore: number;
}

function sentimentLabel(score: number) {
  if (score > 55) return 'positive lean';
  if (score < 45) return 'negative lean';
  return 'neutral';
}

export default function MetricsStrip({ metrics, sentimentScore }: MetricsStripProps) {
  const score = parseFloat(Math.min(100, Math.max(0, sentimentScore)).toFixed(2));
  return (
    <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
      <div className="rounded-lg bg-secondary px-4 py-3">
        <p className="text-[11px] uppercase tracking-[0.04em] text-slate-500">Total reviews</p>
        <p className="mt-2 text-[22px] font-medium text-slate-900">{metrics.total_reviews}</p>
        <p className="mt-1 text-[11px] text-slate-500">fetched from Google</p>
      </div>

      <div className="rounded-lg bg-secondary px-4 py-3">
        <p className="text-[11px] uppercase tracking-[0.04em] text-slate-500">Avg rating</p>
        <p className="mt-2 text-[22px] font-medium text-slate-900">{metrics.average_rating.toFixed(1)}/5</p>
        <p className="mt-1 text-[11px] text-amber">{renderStars(metrics.average_rating)}</p>
      </div>

      <div className="rounded-lg bg-secondary px-4 py-3">
        <p className="text-[11px] uppercase tracking-[0.04em] text-slate-500">AI analyzed</p>
        <p className="mt-2 text-[22px] font-medium text-slate-900">{metrics.reviews_analyzed_by_ai}</p>
        <p className="mt-1 text-[11px] text-slate-500">reviews enriched</p>
      </div>

      <div className="rounded-lg bg-secondary px-4 py-3">
        <p className="text-[11px] uppercase tracking-[0.04em] text-slate-500">Sentiment score</p>
        <p className="mt-2 text-[22px] font-medium text-slate-900">{score}/100</p>
        <p className="mt-1 text-[11px] text-slate-500">{sentimentLabel(score)}</p>
      </div>
    </div>
  );
}

'use client';

import { useMemo, useState } from 'react';
import ReviewCard from './ReviewCard';

interface Review {
  id: string;
  source: string;
  author: string;
  rating: number;
  text: string;
  url: string;
  date: string;
  sentiment: string;
  emotion: string;
  key_topics: string[];
  priority: string;
  suggested_response: string;
}

interface ReviewsListProps {
  reviews: Review[];
}

const sortFunctions: Record<'Date' | 'Rating' | 'Priority', (a: Review, b: Review) => number> = {
  Date: (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  Rating: (a, b) => b.rating - a.rating,
  Priority: (a, b) => {
    const rank: Record<string, number> = { high: 0, medium: 1, low: 2 };
    const getPriority = (r: typeof a) =>
      rank[(r.priority ?? '').toLowerCase()] ?? 3;
    return getPriority(a) - getPriority(b);
  },
};

export default function ReviewsList({ reviews }: ReviewsListProps) {
  const [sort, setSort] = useState<'Date' | 'Rating' | 'Priority'>('Date');
  const [page, setPage] = useState(1);

  const sortedReviews = useMemo(() => {
    return [...reviews].sort(sortFunctions[sort]);
  }, [reviews, sort]);

  const visibleReviews = sortedReviews.slice(0, page * 10);

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2 text-[13px] text-slate-900">
          <span className="font-medium">Reviews</span>
          <span className="text-slate-500">({reviews.length} total · sorted by date)</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {(['Date', 'Rating', 'Priority'] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                setSort(option);
                setPage(1);
              }}
              className={`rounded-full border px-3 py-1 text-[11px] font-medium ${sort === option ? 'border-primary text-primary' : 'border-[#D1D5DB] text-slate-600'}`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {visibleReviews.length ? (
          visibleReviews.map((review: Review) => <ReviewCard key={review.id} review={review} />)
        ) : (
          <p className="rounded-xl border border-[#E5E7EB] bg-white p-5 text-[13px] text-slate-500">No reviews found.</p>
        )}
      </div>

      {visibleReviews.length < sortedReviews.length ? (
        <button
          type="button"
          onClick={() => setPage((prev) => prev + 1)}
          className="w-full rounded-lg border border-primary bg-white py-2.5 text-sm font-medium text-primary"
        >
          Load more
        </button>
      ) : null}
    </div>
  );
}

'use client';

import { useMemo, useState } from 'react';
import { renderStars, timeAgo, truncate } from '../lib/utils';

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

interface ReviewCardProps {
  review: Review;
}

function sentimentColor(sentiment: string | undefined) {
  if (!sentiment) return 'bg-primary-light text-primary-dark';
  const normalized = sentiment.toLowerCase();
  if (normalized === 'positive') return 'bg-green-light text-green-dark';
  if (normalized === 'negative') return 'bg-red-light text-red-dark';
  return 'bg-primary-light text-primary-dark';
}

export default function ReviewCard({ review }: ReviewCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const sentimentClass = sentimentColor(review.sentiment);
  const previewText = useMemo(() => truncate(review.suggested_response, 60), [review.suggested_response]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(review.suggested_response);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleCardClick = () => {
    window.open(review.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 cursor-pointer" onClick={handleCardClick}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[13px] font-medium text-slate-900">{review.author}</p>
          <p className="mt-1 text-[11px] text-slate-500">
            {renderStars(review.rating)} · {timeAgo(review.date)} · {review.source}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-3 py-1 text-[11px] font-medium ${sentimentClass}`}>{review.sentiment}</span>
          <span className={`rounded-full px-3 py-1 text-[11px] font-medium ${sentimentClass}`}>{review.emotion}</span>
        </div>
      </div>

      <p className={`mt-4 text-[13px] leading-6 text-slate-600 ${expanded ? '' : 'overflow-hidden'} `} style={expanded ? {} : { display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
        {review.text}
      </p>
      {review.text.length > 220 ? (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }}
          className="mt-2 text-[13px] font-medium text-primary"
        >
          {expanded ? 'Show less' : 'Read more'}
        </button>
      ) : null}

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {review.key_topics?.map((topic) => (
            <span key={topic} className="rounded-lg bg-purple-light px-2 py-1 text-[11px] font-medium text-purple-dark">
              {topic}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
          {review.priority?.toLowerCase() === 'high' ? (
            <span className="text-[#A32D2D]">Priority: high</span>
          ) : null}
          <span>{previewText}</span>
          <button type="button" onClick={(e) => { e.stopPropagation(); handleCopy(); }} className="text-primary">
            {copied ? 'Copied' : 'Copy response'}
          </button>
        </div>
      </div>
    </div>
  );
}

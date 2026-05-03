'use client';

import { useMemo, useState } from 'react';
import { analyzeBusiness, AnalyzeResponse } from './lib/api';
import { timeAgo, minutesAgo } from './lib/utils';
import SearchCard from './components/SearchCard';
import MetricsStrip from './components/MetricsStrip';
import ReputationRow from './components/ReputationRow';
import SentimentThemesRow from './components/SentimentThemesRow';
import ComplimentsComplaintsRow from './components/ComplimentsComplaintsRow';
import Recommendations from './components/Recommendations';
import ReviewsList from './components/ReviewsList';
import SkeletonLoader from './components/SkeletonLoader';

type PageState = 'idle' | 'loading' | 'success' | 'error';

export default function HomePage() {
  const [businessName, setBusinessName] = useState('');
  const [location, setLocation] = useState('');
  const [status, setStatus] = useState<PageState>('idle');
  const [data, setData] = useState<AnalyzeResponse['data'] | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async () => {
    if (!businessName.trim() || !location.trim()) {
      setErrorMessage('Please enter both business name and location.');
      setStatus('error');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await analyzeBusiness({
        name: businessName.trim(),
        location: location.trim(),
        maxReviews: 50,
      });

      if (!response.success) {
        throw new Error('Analysis failed. Please try again.');
      }

      setData(response.data);
      setStatus('success');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Something went wrong.';
      setErrorMessage(message);
      setStatus('error');
    }
  };

  const headerText = useMemo(() => {
    if (!data) return '';
    return `${data.business.name} · ${data.business.location}`;
  }, [data]);

  const lastUpdated = useMemo(() => {
    if (!data) return '';
    return minutesAgo(data.business.lastFetchedAt);
  }, [data]);

  return (
    <main className="min-h-screen bg-[#F7F9FB] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl space-y-4">
        <SearchCard
          businessName={businessName}
          location={location}
          onBusinessNameChange={setBusinessName}
          onLocationChange={setLocation}
          onAnalyze={handleSubmit}
          loading={status === 'loading'}
        />

        {status === 'error' && errorMessage ? (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {errorMessage}
          </div>
        ) : null}

        {status === 'loading' ? (
          <SkeletonLoader />
        ) : null}

        {status === 'success' && data ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-[#E5E7EB] bg-white px-6 py-4 text-sm text-slate-700 shadow-sm">
              <span className="font-medium text-[13px] text-slate-900">{headerText}</span>
              <span className="ml-2 text-[13px] text-slate-500">— Last updated: {lastUpdated}</span>
            </div>

            <MetricsStrip metrics={data.dashboard_metrics} sentimentScore={data.analysis.sentiment_score} />
            <ReputationRow reputation={data.reputation} />
            <SentimentThemesRow analysis={data.analysis} />
            <ComplimentsComplaintsRow analysis={data.analysis} />
            <Recommendations recommendations={data.analysis.recommendations} />
            <ReviewsList reviews={data.reviews} />
          </div>
        ) : null}
      </div>
    </main>
  );
}

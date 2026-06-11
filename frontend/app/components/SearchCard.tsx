'use client';

import { ChangeEvent } from 'react';

interface SearchCardProps {
  businessName: string;
  location: string;
  onBusinessNameChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onAnalyze: () => void;
  loading: boolean;
}

export default function SearchCard({
  businessName,
  location,
  onBusinessNameChange,
  onLocationChange,
  onAnalyze,
  loading,
}: SearchCardProps) {
  return (
    <div className="rounded-[12px] border border-[#E5E7EB] bg-white px-6 py-5 shadow-sm">
      <div className="space-y-2">
        <h1 className="text-[18px] font-medium text-slate-900">AI-Powered Reputation Monitoring</h1>
        <p className="text-[13px] text-slate-500">
          Search any business to analyze Google reviews with AI
        </p>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <div>
          <label className="mb-1 block text-[12px] text-slate-500">Business name</label>
          <input
            value={businessName}
            onChange={(event: ChangeEvent<HTMLInputElement>) => onBusinessNameChange(event.target.value)}
            placeholder="e.g. KFC, Starbucks"
            className="h-9 w-full rounded-lg border border-[#D1D5DB] bg-[#F3F4F6] px-3 text-[14px] text-slate-900 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>

        <div>
          <label className="mb-1 block text-[12px] text-slate-500">City / location</label>
          <input
            value={location}
            onChange={(event: ChangeEvent<HTMLInputElement>) => onLocationChange(event.target.value)}
            placeholder="e.g. Mumbai, Lucknow"
            className="h-9 w-full rounded-lg border border-[#D1D5DB] bg-[#F3F4F6] px-3 text-[14px] text-slate-900 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="flex items-end">
          <button
            type="button"
            onClick={onAnalyze}
            disabled={loading}
            className="h-9 w-full rounded-lg bg-primary text-sm font-medium text-white transition disabled:cursor-not-allowed disabled:opacity-60"
          >
            Analyze →
          </button>
        </div>
      </div>
    </div>
  );
}

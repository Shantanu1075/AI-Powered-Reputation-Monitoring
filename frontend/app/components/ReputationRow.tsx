'use client';

interface Reputation {
  score: number;
  status: string;
  summary: string;
}

interface ReputationRowProps {
  reputation: Reputation;
}

const ringGradient = (score: number) => {
  const fill = Math.min(100, Math.max(0, score));
  return `conic-gradient(#185FA5 ${fill}%, rgba(226, 232, 240, 1) ${fill}% 100%)`;
};

export default function ReputationRow({ reputation }: ReputationRowProps) {
  return (
    <div className="grid gap-3 lg:grid-cols-[180px_1fr]">
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 text-center">
        <div className="mx-auto mb-4 flex h-[90px] w-[90px] items-center justify-center rounded-full" style={{ background: ringGradient(reputation.score) }}>
          <div className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-white">
            <div>
              <p className="text-[20px] font-medium text-slate-900">{reputation.score}</p>
              <p className="text-[10px] text-slate-500">/100</p>
            </div>
          </div>
        </div>
        <span className="inline-flex rounded-full bg-[#E6F1FB] px-3 py-1 text-[12px] font-medium text-primary">
          {reputation.status}
        </span>
        <p className="mt-3 text-[12px] text-slate-500">Reputation score</p>
      </div>

      <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
        <p className="text-[11px] uppercase tracking-[0.04em] text-slate-500">Overall reputation summary</p>
        <p className="mt-3 text-[13px] leading-[1.6] text-slate-600">{reputation.summary}</p>
      </div>
    </div>
  );
}

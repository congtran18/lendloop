import type { EnrichedLoan } from "@/types/lendloop";
import { LoanListSkeleton } from "@/components/ui/Skeletons";
import { LoanCard } from "./LoanCard";

export function LoansListTab({
  title,
  emptyMessage,
  loans,
  perspective,
}: {
  title: string;
  emptyMessage: string;
  loans: EnrichedLoan[] | undefined;
  perspective: "borrower" | "lender";
}) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-ink">{title}</h1>
        {loans && loans.length > 0 && (
          <span className="text-xs font-medium tabular-nums text-ink-muted">
            {loans.length} {loans.length === 1 ? "record" : "records"}
          </span>
        )}
      </div>

      {loans === undefined ? (
        <LoanListSkeleton count={3} label={`Loading ${title.toLowerCase()}`} />
      ) : loans.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-surface p-12 text-center text-sm text-ink-muted">
          {emptyMessage}
        </div>
      ) : (
        <div className="space-y-3">
          {loans.map((loan) => (
            <LoanCard key={loan._id} loan={loan} perspective={perspective} />
          ))}
        </div>
      )}
    </section>
  );
}

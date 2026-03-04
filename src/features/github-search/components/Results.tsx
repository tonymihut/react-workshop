import type { ReactNode } from "react";

type ResultsProps = {
  loading: boolean;
  error: string | null;
  isEmpty: boolean;
  empty: ReactNode;
  children: ReactNode;
};

export function Results({ loading, error, isEmpty, empty, children }: ResultsProps) {
  if (loading) return <p className="text-slate-500">Loading…</p>;
  if (error) return <p className="text-sm text-red-600">{error}</p>;
  if (isEmpty) return <div className="text-slate-500">{empty}</div>;

  return <>{children}</>;
}
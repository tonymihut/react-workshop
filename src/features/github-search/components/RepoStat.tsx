export function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-1 text-xs text-slate-600">
      <span className="font-medium">{label}:</span>
      <span>{value.toLocaleString()}</span>
    </div>
  );
}

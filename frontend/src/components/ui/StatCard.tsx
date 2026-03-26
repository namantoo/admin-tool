interface StatCardProps {
  label: string;
  value: number | string;
  sub?: string;
}

/**
 * Bordered stat block — flat, no fill, no shadow.
 * Matches the napro.vercel.app stat row aesthetic.
 */
export function StatCard({ label, value, sub }: StatCardProps) {
  return (
    <div className="stat-block flex flex-col gap-2">
      <p className="font-display font-bold text-3xl text-[var(--ink)] leading-none">
        {value}
      </p>
      <div>
        <p className="label-micro">{label}</p>
        {sub && <p className="text-xs text-[var(--ink-faint)] mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

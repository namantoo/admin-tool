interface StatCardProps {
  label: string;
  value: number | string;
  icon?: React.ReactNode;
  trend?: string;
}

export function StatCard({ label, value, icon, trend }: StatCardProps) {
  return (
    <div className="card flex items-start justify-between">
      <div>
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
        {trend && <p className="text-xs text-gray-400 mt-1">{trend}</p>}
      </div>
      {icon && (
        <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center text-primary">
          {icon}
        </div>
      )}
    </div>
  );
}

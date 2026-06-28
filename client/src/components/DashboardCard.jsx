function DashboardCard({ label, count, color }) {
  const colorMap = {
    indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    blue:   'bg-blue-50   text-blue-700   border-blue-200',
    yellow: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    green:  'bg-green-50  text-green-700  border-green-200',
    red:    'bg-red-50    text-red-700    border-red-200',
  };

  return (
    <div className={`rounded-xl border p-5 ${colorMap[color] ?? colorMap.indigo}`}>
      <p className="text-3xl font-bold tabular-nums">{count}</p>
      <p className="text-sm font-medium mt-1 opacity-80">{label}</p>
    </div>
  );
}

export default DashboardCard;

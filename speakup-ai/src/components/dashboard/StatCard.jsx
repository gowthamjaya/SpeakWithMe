const colorMap = {
  blue: 'from-blue-500 to-blue-600',
  purple: 'from-purple-500 to-pink-500',
  green: 'from-emerald-500 to-green-600',
  orange: 'from-orange-500 to-amber-500',
};

export default function StatCard({ icon: Icon, value, label, color = 'blue' }) {
  return (
    <div className="bg-app-card border border-app-border rounded-2xl p-5">
      <div
        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${colorMap[color]} flex items-center justify-center mb-4`}
      >
        <Icon size={20} className="text-white" />
      </div>
      <p className="text-3xl font-bold text-white">{value}</p>
      <p className="text-app-muted text-sm mt-1">{label}</p>
    </div>
  );
}

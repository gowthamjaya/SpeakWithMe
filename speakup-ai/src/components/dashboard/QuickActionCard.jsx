import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const colorMap = {
  blue: 'from-blue-500 to-blue-600',
  purple: 'from-purple-500 to-pink-500',
  orange: 'from-orange-500 to-amber-500',
  green: 'from-emerald-500 to-green-600',
};

export default function QuickActionCard({ to, icon: Icon, title, color = 'blue' }) {
  return (
    <Link
      to={to}
      className="bg-app-card border border-app-border rounded-2xl p-5 hover:border-violet-500/40 hover:-translate-y-0.5 transition-all group"
    >
      <div
        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${colorMap[color]} flex items-center justify-center mb-4`}
      >
        <Icon size={20} className="text-white" />
      </div>
      <p className="font-semibold text-white mb-3">{title}</p>
      <ArrowRight
        size={16}
        className="text-app-muted group-hover:text-violet-400 group-hover:translate-x-1 transition-all"
      />
    </Link>
  );
}

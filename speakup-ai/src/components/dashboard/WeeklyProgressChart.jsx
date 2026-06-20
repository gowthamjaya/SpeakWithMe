import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export default function WeeklyProgressChart({ data }) {
  return (
    <div className="bg-app-card border border-app-border rounded-2xl p-5">
      <h3 className="font-semibold text-white mb-4">Weekly Progress</h3>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="weeklyFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#242b52" vertical={false} />
          <XAxis dataKey="day" stroke="#8b93b8" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis
            domain={[0, 100]}
            stroke="#8b93b8"
            tickLine={false}
            axisLine={false}
            fontSize={12}
          />
          <Tooltip
            contentStyle={{
              background: '#141938',
              border: '1px solid #242b52',
              borderRadius: 8,
              color: '#fff',
            }}
          />
          <Area
            type="monotone"
            dataKey="minutes"
            stroke="#8b5cf6"
            strokeWidth={2}
            fill="url(#weeklyFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from 'recharts';

export default function SkillRadarChart({ data }) {
  return (
    <div className="bg-app-card border border-app-border rounded-2xl p-5">
      <h3 className="font-semibold text-white mb-4">Skill Distribution</h3>
      <ResponsiveContainer width="100%" height={260}>
        <RadarChart data={data}>
          <PolarGrid stroke="#242b52" />
          <PolarAngleAxis dataKey="skill" stroke="#8b93b8" fontSize={12} />
          <PolarRadiusAxis stroke="#242b52" domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            dataKey="value"
            stroke="#8b5cf6"
            fill="#8b5cf6"
            fillOpacity={0.35}
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

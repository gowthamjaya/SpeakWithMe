import { Mic, Clock, BookOpen, Gift, Target, Briefcase, Trophy, TrendingUp, Sparkles } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import EmptyState from '../components/common/EmptyState';
import StatCard from '../components/dashboard/StatCard';
import QuickActionCard from '../components/dashboard/QuickActionCard';
import WeeklyProgressChart from '../components/dashboard/WeeklyProgressChart';
import SkillRadarChart from '../components/dashboard/SkillRadarChart';
import { weeklyProgress, skillDistribution } from '../data/mockData';

export default function Dashboard() {
  return (
    <div>
      <PageHeader
        title="Welcome back, Gowtham"
        subtitle="Let's continue improving your communication skills"
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={Mic} value="0" label="Total Sessions" color="blue" />
        <StatCard icon={Clock} value="0" label="Speaking Hours" color="purple" />
        <StatCard icon={BookOpen} value="0" label="Words Learned" color="green" />
        <StatCard icon={Gift} value="0" label="Interviews" color="orange" />
      </div>

      <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <QuickActionCard to="/speaking-practice" icon={Mic} title="Speaking Practice" color="blue" />
        <QuickActionCard to="/spin-and-speak" icon={Target} title="Spin & Speak" color="purple" />
        <QuickActionCard to="/mock-interview" icon={Briefcase} title="Mock Interview" color="orange" />
        <QuickActionCard to="/vocabulary" icon={BookOpen} title="Vocabulary" color="green" />
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <WeeklyProgressChart data={weeklyProgress} />
        <SkillRadarChart data={skillDistribution} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <div className="bg-app-card border border-app-border rounded-2xl p-5">
          <h3 className="font-semibold text-white mb-2">Recent Sessions</h3>
          <EmptyState
            icon={Mic}
            title="No sessions yet. Start practicing!"
            action={
              <a
                href="/speaking-practice"
                className="bg-blue-600 hover:bg-blue-500 transition-colors text-white text-sm font-medium px-5 py-2.5 rounded-lg"
              >
                Start Practice
              </a>
            }
          />
        </div>

        <div className="bg-app-card border border-app-border rounded-2xl p-5">
          <h3 className="font-semibold text-white mb-2">Recent Achievements</h3>
          <EmptyState
            icon={Trophy}
            title="Complete activities to earn achievements!"
            action={
              <a
                href="/leaderboard"
                className="text-blue-400 hover:text-blue-300 text-sm font-medium inline-flex items-center gap-1"
              >
                View All Achievements <span aria-hidden>→</span>
              </a>
            }
          />
        </div>
      </div>

      <div className="bg-gradient-to-r from-violet-600/20 to-blue-600/20 border border-violet-500/30 rounded-2xl p-5 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-start gap-3">
          <TrendingUp className="text-violet-400 mt-0.5" size={22} />
          <div>
            <p className="font-semibold text-white">Check Your Placement Readiness</p>
            <p className="text-app-muted text-sm">
              Get a comprehensive score based on all your practice sessions
            </p>
          </div>
        </div>
        <a
          href="/placement-score"
          className="bg-blue-600 hover:bg-blue-500 transition-colors text-white text-sm font-medium px-5 py-2.5 rounded-lg inline-flex items-center gap-2"
        >
          <Sparkles size={14} /> Check Score
        </a>
      </div>
    </div>
  );
}

import {
  LayoutDashboard,
  Mic,
  Target,
  Briefcase,
  BookOpen,
  FileText,
  MessageSquare,
  PenLine,
  Volume2,
  ScanLine,
  TrendingUp,
  Trophy,
  BarChart3,
} from 'lucide-react';

// Single source of truth for the sidebar AND the router.
// `ready: true` pages have a full implementation, `ready: false` pages
// render the shared ComingSoon layout so the app stays fully navigable.
export const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard, ready: true },
  { path: '/speaking-practice', label: 'Speaking Practice', icon: Mic, ready: true },
  { path: '/spin-and-speak', label: 'Spin & Speak', icon: Target, ready: true },
  { path: '/mock-interview', label: 'Mock Interview', icon: Briefcase, ready: true },
  { path: '/vocabulary', label: 'Vocabulary', icon: BookOpen, ready: false },
  { path: '/grammar', label: 'Grammar', icon: FileText, ready: false },
  { path: '/debate-arena', label: 'Debate Arena', icon: MessageSquare, ready: false },
  { path: '/story-challenge', label: 'Story Challenge', icon: PenLine, ready: false },
  { path: '/pronunciation', label: 'Pronunciation', icon: Volume2, ready: false },
  { path: '/resume-interview', label: 'Resume Interview', icon: ScanLine, ready: false },
  { path: '/placement-score', label: 'Placement Score', icon: TrendingUp, ready: false },
  { path: '/leaderboard', label: 'Leaderboard', icon: Trophy, ready: false },
  { path: '/analytics', label: 'Analytics', icon: BarChart3, ready: false },
];

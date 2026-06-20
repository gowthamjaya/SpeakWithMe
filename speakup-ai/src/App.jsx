import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import SpeakingPractice from './pages/SpeakingPractice';
import SpinAndSpeak from './pages/SpinAndSpeak';
import MockInterview from './pages/MockInterview';
import Vocabulary from './pages/Vocabulary';
import Grammar from './pages/Grammar';
import DebateArena from './pages/DebateArena';
import StoryChallenge from './pages/StoryChallenge';
import Pronunciation from './pages/Pronunciation';
import ResumeInterview from './pages/ResumeInterview';
import PlacementScore from './pages/PlacementScore';
import Leaderboard from './pages/Leaderboard';
import Analytics from './pages/Analytics';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/speaking-practice" element={<SpeakingPractice />} />
        <Route path="/spin-and-speak" element={<SpinAndSpeak />} />
        <Route path="/mock-interview" element={<MockInterview />} />
        <Route path="/vocabulary" element={<Vocabulary />} />
        <Route path="/grammar" element={<Grammar />} />
        <Route path="/debate-arena" element={<DebateArena />} />
        <Route path="/story-challenge" element={<StoryChallenge />} />
        <Route path="/pronunciation" element={<Pronunciation />} />
        <Route path="/resume-interview" element={<ResumeInterview />} />
        <Route path="/placement-score" element={<PlacementScore />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/analytics" element={<Analytics />} />
      </Routes>
    </Layout>
  );
}

export default App;

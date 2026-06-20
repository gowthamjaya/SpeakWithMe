import { useState } from 'react';
import { MessageSquare, ArrowLeft, Send } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { debateTopics, getRandomRebuttal } from '../data/mockData';

const MAX_ROUNDS = 3;

export default function DebateArena() {
  const [topic, setTopic] = useState(null);
  const [stance, setStance] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [round, setRound] = useState(0);
  const [done, setDone] = useState(false);

  function startDebate(chosenTopic, chosenStance) {
    setTopic(chosenTopic);
    setStance(chosenStance);
    setRound(1);
    setDone(false);
    setMessages([
      {
        from: 'ai',
        text: `You're arguing ${chosenStance} "${chosenTopic}". Here's my opening challenge: ${getRandomRebuttal()}`,
      },
    ]);
  }

  function exitDebate() {
    setTopic(null);
    setStance(null);
    setMessages([]);
    setInput('');
  }

  function sendRebuttal() {
    if (!input.trim()) return;
    const userMsg = { from: 'user', text: input.trim() };
    setInput('');

    if (round >= MAX_ROUNDS) {
      setMessages((m) => [...m, userMsg]);
      setDone(true);
      return;
    }

    const aiMsg = { from: 'ai', text: getRandomRebuttal() };
    setMessages((m) => [...m, userMsg, aiMsg]);
    setRound((r) => r + 1);
  }

  if (!topic) {
    return (
      <div>
        <PageHeader title="Debate Arena" subtitle="Practice structured arguments against AI on trending topics" />
        <div className="grid lg:grid-cols-2 gap-4">
          {debateTopics.map((t) => (
            <div key={t} className="bg-app-card border border-app-border rounded-2xl p-5">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center shrink-0">
                  <MessageSquare size={18} className="text-white" />
                </div>
                <p className="font-medium text-white">{t}</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => startDebate(t, 'For')}
                  className="flex-1 bg-blue-600 hover:bg-blue-500 transition-colors text-white text-sm font-medium px-4 py-2 rounded-lg"
                >
                  Argue For
                </button>
                <button
                  onClick={() => startDebate(t, 'Against')}
                  className="flex-1 bg-white/5 hover:bg-white/10 transition-colors text-white text-sm font-medium px-4 py-2 rounded-lg"
                >
                  Argue Against
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <button onClick={exitDebate} className="flex items-center gap-2 text-app-muted hover:text-white text-sm mb-5">
        <ArrowLeft size={16} /> Back to Debate Arena
      </button>

      <PageHeader title={topic} subtitle={`Arguing ${stance} — round ${Math.min(round, MAX_ROUNDS)} of ${MAX_ROUNDS}`} />

      <div className="bg-app-card border border-app-border rounded-2xl p-5 flex flex-col" style={{ minHeight: 420 }}>
        <div className="flex-1 space-y-4 mb-5 overflow-y-auto">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                  m.from === 'user'
                    ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                    : 'bg-white/5 text-white'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>

        {!done ? (
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendRebuttal()}
              placeholder="Type your rebuttal..."
              className="flex-1 bg-white/5 border border-app-border rounded-xl px-4 py-3 text-sm text-white placeholder:text-app-muted focus:outline-none focus:border-violet-500"
            />
            <button
              onClick={sendRebuttal}
              className="bg-gradient-to-r from-violet-600 to-blue-600 hover:opacity-90 transition-opacity text-white p-3 rounded-xl"
            >
              <Send size={18} />
            </button>
          </div>
        ) : (
          <div className="border-t border-app-border pt-5 text-center">
            <p className="font-semibold text-white mb-1">Debate Complete</p>
            <p className="text-app-muted text-sm mb-4">
              Real scoring on argument strength and structure plugs in here once connected to an LLM backend.
            </p>
            <button
              onClick={exitDebate}
              className="bg-blue-600 hover:bg-blue-500 transition-colors text-white text-sm font-medium px-5 py-2.5 rounded-lg"
            >
              Choose Another Topic
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

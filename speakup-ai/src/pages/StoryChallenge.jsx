import { useState, useRef, useEffect } from 'react';
import { PenLine, Shuffle, Mic, Square, Loader2 } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { storyPrompts } from '../data/mockData';

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export default function StoryChallenge() {
  const [promptIndex, setPromptIndex] = useState(0);
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (recording) intervalRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    else clearInterval(intervalRef.current);
    return () => clearInterval(intervalRef.current);
  }, [recording]);

  function newPrompt() {
    let next = Math.floor(Math.random() * storyPrompts.length);
    if (next === promptIndex) next = (next + 1) % storyPrompts.length;
    setPromptIndex(next);
    setFeedback(null);
    setStatus('idle');
    setSeconds(0);
  }

  function startRecording() {
    setFeedback(null);
    setSeconds(0);
    setRecording(true);
    setStatus('recording');
  }

  function stopRecording() {
    setRecording(false);
    setStatus('analyzing');
    setTimeout(() => {
      setFeedback({
        structure: Math.floor(Math.random() * 20) + 70,
        creativity: Math.floor(Math.random() * 20) + 70,
        vocabulary: Math.floor(Math.random() * 20) + 70,
        note: 'Strong opening. Try adding a clear turning point in the middle to raise the stakes before the ending.',
      });
      setStatus('done');
    }, 1800);
  }

  return (
    <div>
      <PageHeader title="Story Challenge" subtitle="Improve storytelling and structure with guided speaking prompts" />

      <div className="bg-app-card border border-app-border rounded-2xl p-6 mb-6">
        <div className="flex items-start gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center shrink-0">
            <PenLine size={20} className="text-white" />
          </div>
          <p className="text-white font-medium pt-2">{storyPrompts[promptIndex]}</p>
        </div>
        <button
          onClick={newPrompt}
          className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-medium"
        >
          <Shuffle size={15} /> New Prompt
        </button>
      </div>

      <div className="bg-app-card border border-app-border rounded-2xl p-5">
        <h3 className="font-semibold text-white mb-4">Tell Your Story</h3>
        <div className="flex flex-col items-center gap-4 py-6">
          <button
            disabled={status === 'analyzing'}
            onClick={recording ? stopRecording : startRecording}
            className={`w-20 h-20 rounded-full flex items-center justify-center transition-all disabled:opacity-30 ${
              recording ? 'bg-red-500 hover:bg-red-400 animate-pulse' : 'bg-gradient-to-br from-violet-600 to-blue-600 hover:opacity-90'
            }`}
          >
            {status === 'analyzing' ? (
              <Loader2 size={28} className="text-white animate-spin" />
            ) : recording ? (
              <Square size={26} className="text-white" />
            ) : (
              <Mic size={28} className="text-white" />
            )}
          </button>
          <p className="text-app-muted text-sm">
            {status === 'recording' && `Recording... ${formatTime(seconds)}`}
            {status === 'analyzing' && 'Analyzing your story...'}
            {status === 'idle' && 'Tap to start telling your story'}
            {status === 'done' && `Recorded ${formatTime(seconds)} — see feedback below`}
          </p>
        </div>

        {feedback && (
          <div className="mt-2 border-t border-app-border pt-5">
            <h4 className="font-semibold text-white mb-4">AI Feedback</h4>
            <div className="grid grid-cols-3 gap-3 mb-4">
              <Metric label="Structure" value={feedback.structure} />
              <Metric label="Creativity" value={feedback.creativity} />
              <Metric label="Vocabulary" value={feedback.vocabulary} />
            </div>
            <p className="text-sm text-app-muted">{feedback.note}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="bg-white/5 rounded-xl p-4 text-center">
      <p className="text-2xl font-bold text-white">{value}%</p>
      <p className="text-xs text-app-muted mt-1">{label}</p>
    </div>
  );
}

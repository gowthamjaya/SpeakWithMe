import { useState } from 'react';
import { Volume2, Mic, Loader2 } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { pronunciationWords } from '../data/mockData';

export default function Pronunciation() {
  const [activeWord, setActiveWord] = useState(null);
  const [status, setStatus] = useState('idle');
  const [result, setResult] = useState(null);

  function selectWord(item) {
    setActiveWord(item);
    setStatus('idle');
    setResult(null);
  }

  function record() {
    setStatus('recording');
    setTimeout(() => setStatus('analyzing'), 1200);
    setTimeout(() => {
      const syllables = activeWord.word
        .replace(/[^a-zA-Z]/g, '')
        .match(/.{1,3}/g) || [activeWord.word];
      setResult({
        overall: Math.floor(Math.random() * 25) + 65,
        syllables: syllables.map((s) => ({
          text: s,
          accuracy: ['strong', 'okay', 'weak'][Math.floor(Math.random() * 3)],
        })),
      });
      setStatus('done');
    }, 2200);
  }

  const accuracyColor = { strong: 'bg-emerald-500/20 text-emerald-300', okay: 'bg-amber-500/20 text-amber-300', weak: 'bg-red-500/20 text-red-300' };

  return (
    <div>
      <PageHeader title="Pronunciation" subtitle="Get word-level pronunciation scoring and correction tips" />

      <div className="grid lg:grid-cols-[280px_1fr] gap-5">
        <div className="bg-app-card border border-app-border rounded-2xl p-4 space-y-1">
          {pronunciationWords.map((item) => (
            <button
              key={item.word}
              onClick={() => selectWord(item)}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                activeWord?.word === item.word
                  ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                  : 'text-app-muted hover:bg-white/5 hover:text-white'
              }`}
            >
              {item.word}
            </button>
          ))}
        </div>

        <div className="bg-app-card border border-app-border rounded-2xl p-8">
          {!activeWord ? (
            <div className="flex flex-col items-center text-center py-10">
              <Volume2 size={32} className="text-app-muted/40 mb-3" />
              <p className="text-app-muted">Pick a word from the list to practice its pronunciation.</p>
            </div>
          ) : (
            <div className="text-center">
              <p className="text-3xl font-bold text-white mb-2">{activeWord.word}</p>
              <p className="text-app-muted mb-8">{activeWord.phonetic}</p>

              <button
                disabled={status === 'recording' || status === 'analyzing'}
                onClick={record}
                className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-violet-600 to-blue-600 hover:opacity-90 disabled:opacity-50 flex items-center justify-center mb-4"
              >
                {status === 'analyzing' || status === 'recording' ? (
                  <Loader2 size={28} className="text-white animate-spin" />
                ) : (
                  <Mic size={28} className="text-white" />
                )}
              </button>
              <p className="text-app-muted text-sm mb-8">
                {status === 'recording' && 'Listening...'}
                {status === 'analyzing' && 'Scoring your pronunciation...'}
                {status === 'idle' && 'Tap to record yourself saying this word'}
                {status === 'done' && 'Here\'s how it sounded'}
              </p>

              {result && (
                <div className="border-t border-app-border pt-6">
                  <p className="text-2xl font-bold text-white mb-1">{result.overall}%</p>
                  <p className="text-app-muted text-sm mb-5">Overall accuracy</p>
                  <div className="flex justify-center gap-2 flex-wrap">
                    {result.syllables.map((syl, i) => (
                      <span
                        key={i}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium ${accuracyColor[syl.accuracy]}`}
                      >
                        {syl.text}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

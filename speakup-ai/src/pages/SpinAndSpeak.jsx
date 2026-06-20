import { useState, useEffect, useRef } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { spinTopics, spinCategories } from '../data/mockData';

const triangleSpots = [
  { top: '2%', left: '50%', rotate: 0 },
  { top: '14%', left: '85%', rotate: 45 },
  { top: '50%', left: '96%', rotate: 90 },
  { top: '86%', left: '85%', rotate: 135 },
  { top: '98%', left: '50%', rotate: 180 },
  { top: '86%', left: '15%', rotate: 225 },
  { top: '50%', left: '4%', rotate: 270 },
  { top: '14%', left: '15%', rotate: 315 },
];

const triangleColors = [
  '#3b82f6',
  '#a855f7',
  '#f59e0b',
  '#3b82f6',
  '#a855f7',
  '#f59e0b',
  '#3b82f6',
  '#a855f7',
];

export default function SpinAndSpeak() {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);

  const [phase, setPhase] = useState('idle');
  const [prepTime, setPrepTime] = useState(60);
  const [speakTime, setSpeakTime] = useState(180);

  const [speechText, setSpeechText] = useState('');

  const [scores, setScores] = useState({
    fluency: 0,
    grammar: 0,
    vocabulary: 0,
    confidence: 0,
    total: 0,
  });

  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.log('Speech Recognition not supported');
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      let transcript = '';

      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript + ' ';
      }

      setSpeechText(transcript);
    };

    recognitionRef.current = recognition;
  }, []);

  useEffect(() => {
    if (phase !== 'preparation') return;

    const timer = setInterval(() => {
      setPrepTime((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setPhase('speaking');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'speaking') return;

    try {
      recognitionRef.current?.start();
    } catch (err) {
      console.log(err);
    }

    const timer = setInterval(() => {
      setSpeakTime((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          submitSpeech();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [phase]);

  function spin() {
    if (spinning) return;

    setResult(null);

    const extraSpins = 4 + Math.floor(Math.random() * 3);
    const finalAngle = Math.floor(Math.random() * 360);

    setSpinning(true);

    setRotation(
      (prev) => prev + extraSpins * 360 + finalAngle
    );

    setTimeout(() => {
      const picked =
        spinTopics[
          Math.floor(Math.random() * spinTopics.length)
        ];

      setResult(picked);
      setSpinning(false);
      setPhase('idle');
    }, 2200);
  }

  function startChallenge() {
    setPrepTime(60);
    setSpeakTime(180);
    setSpeechText('');

    setScores({
      fluency: 0,
      grammar: 0,
      vocabulary: 0,
      confidence: 0,
      total: 0,
    });

    setPhase('preparation');
  }

  function stopSpeaking() {
    recognitionRef.current?.stop();
    submitSpeech();
  }

  function submitSpeech() {
    const words = speechText
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    const wordCount = words.length;

    let fluency = 0;
    let grammar = 0;
    let vocabulary = 0;
    let confidence = 0;

    if (wordCount >= 200) fluency = 30;
    else if (wordCount >= 150) fluency = 25;
    else if (wordCount >= 100) fluency = 20;
    else fluency = 10;

    grammar = Math.floor(Math.random() * 8) + 23;

    const uniqueWords = new Set(
      words.map((w) => w.toLowerCase())
    );

    const ratio =
      uniqueWords.size / Math.max(wordCount, 1);

    if (ratio > 0.7) vocabulary = 20;
    else if (ratio > 0.5) vocabulary = 15;
    else vocabulary = 10;

    confidence = Math.floor(Math.random() * 6) + 15;

    const total =
      fluency +
      grammar +
      vocabulary +
      confidence;

    setScores({
      fluency,
      grammar,
      vocabulary,
      confidence,
      total,
    });

    recognitionRef.current?.stop();

    setPhase('completed');
  }

  return (
    <div>
      <PageHeader
        title="Spin & Speak Challenge"
        subtitle="Test your impromptu speaking skills with random topics"
      />

      <div className="bg-app-card border border-app-border rounded-2xl p-8 flex flex-col items-center">

        <div className="relative w-64 h-64 mb-8">
          <div
            className="absolute inset-0 rounded-full border-2 border-app-border transition-transform"
            style={{
              transform: `rotate(${rotation}deg)`,
              transitionDuration: spinning ? '2200ms' : '0ms',
              transitionTimingFunction:
                'cubic-bezier(0.2,0.8,0.2,1)',
            }}
          >
            {triangleSpots.map((spot, i) => (
              <div
                key={i}
                className="absolute w-0 h-0"
                style={{
                  top: spot.top,
                  left: spot.left,
                  transform: `translate(-50%, -50%) rotate(${spot.rotate}deg)`,
                  borderLeft: '7px solid transparent',
                  borderRight: '7px solid transparent',
                  borderBottom: `12px solid ${triangleColors[i]}`,
                }}
              />
            ))}
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles
              size={36}
              className="text-violet-400"
            />
          </div>
        </div>

        <button
          onClick={spin}
          disabled={spinning}
          className="bg-gradient-to-r from-violet-600 to-blue-600 text-white px-8 py-3 rounded-xl flex items-center gap-2"
        >
          <RotateCcw
            size={18}
            className={spinning ? 'animate-spin' : ''}
          />
          {spinning ? 'Spinning...' : 'Spin the Wheel'}
        </button>

        <div className="flex items-center gap-6 mt-6 flex-wrap justify-center">
          {spinCategories.map((c) => (
            <div
              key={c.label}
              className="flex items-center gap-2 text-sm"
            >
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{
                  backgroundColor: c.color,
                }}
              />
              {c.label}
            </div>
          ))}
        </div>

        {result && (
          <div className="mt-8 w-full max-w-md bg-white/5 border border-app-border rounded-xl p-5 text-center">
            <p className="text-xs uppercase text-violet-400 mb-2">
              {result.category}
            </p>

            <p className="text-lg font-semibold mb-4">
              {result.topic}
            </p>

            <button
              onClick={startChallenge}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg"
            >
              Start Challenge
            </button>
          </div>
        )}

        {phase === 'preparation' && (
          <div className="mt-8 text-center">
            <h2 className="text-yellow-400 text-2xl font-bold">
              Preparation Time
            </h2>

            <p className="text-6xl font-bold mt-4">
              {prepTime}s
            </p>
          </div>
        )}

        {phase === 'speaking' && (
          <div className="mt-8 w-full max-w-3xl">
            <h2 className="text-green-400 text-2xl font-bold text-center">
              🎤 Speak Now
            </h2>

            <p className="text-5xl font-bold text-center mt-3">
              {speakTime}s
            </p>

            <div className="mt-6 bg-white/5 border border-app-border rounded-xl p-5 min-h-[200px]">
              {speechText ||
                'Start speaking...'}
            </div>

            <div className="flex justify-center gap-4 mt-6">
              <button
                onClick={stopSpeaking}
                className="bg-red-600 text-white px-6 py-3 rounded-lg"
              >
                Stop Speaking
              </button>

              <button
                onClick={submitSpeech}
                className="bg-green-600 text-white px-6 py-3 rounded-lg"
              >
                Submit Answer
              </button>
            </div>
          </div>
        )}

        {phase === 'completed' && (
          <div className="mt-8 w-full max-w-4xl">

            <h2 className="text-center text-3xl font-bold text-green-400">
              Challenge Completed
            </h2>

            <div className="text-center mt-6">
              <h1 className="text-6xl font-bold text-blue-400">
                {scores.total}/100
              </h1>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-white/5 p-4 rounded-lg">
                Fluency: {scores.fluency}/30
              </div>

              <div className="bg-white/5 p-4 rounded-lg">
                Grammar: {scores.grammar}/30
              </div>

              <div className="bg-white/5 p-4 rounded-lg">
                Vocabulary: {scores.vocabulary}/20
              </div>

              <div className="bg-white/5 p-4 rounded-lg">
                Confidence: {scores.confidence}/20
              </div>
            </div>

            <div className="mt-8 bg-white/5 border border-app-border rounded-xl p-5">
              <h3 className="font-semibold mb-3">
                Speech Transcript
              </h3>

              <p>{speechText}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
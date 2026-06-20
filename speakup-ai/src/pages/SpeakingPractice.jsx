import { useState, useRef, useEffect } from 'react';
import { Mic, Square } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { speakingTopics } from '../data/mockData';

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return `${mins.toString().padStart(2, '0')}:${secs
    .toString()
    .padStart(2, '0')}`;
}

export default function SpeakingPractice() {
  const [selectedTopic, setSelectedTopic] = useState('');
  const [customTopic, setCustomTopic] = useState('');

  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const [transcript, setTranscript] = useState('');
  const [feedback, setFeedback] = useState(null);

  const timerRef = useRef(null);
  const recognitionRef = useRef(null);

  const activeTopic = customTopic.trim() || selectedTopic;

  useEffect(() => {
    if (recording) {
      timerRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [recording]);

  const analyzeSpeech = (text) => {
    const words = text.trim().split(/\s+/).filter(Boolean);

    const fillerList = [
      'um',
      'uh',
      'like',
      'actually',
      'basically',
      'you know',
      'so'
    ];

    let fillerCount = 0;

    fillerList.forEach((filler) => {
      const regex = new RegExp(`\\b${filler}\\b`, 'gi');
      const matches = text.match(regex);

      if (matches) {
        fillerCount += matches.length;
      }
    });

    const wordCount = words.length;

    const confidence = Math.max(
      60,
      Math.min(100, 100 - fillerCount * 3)
    );

    const fluency = Math.min(
      100,
      60 + Math.floor(wordCount / 5)
    );

    const vocabulary = Math.min(
      100,
      65 + new Set(words).size / 2
    );

    const grammar = Math.min(
      100,
      70 + Math.floor(wordCount / 10)
    );

    const pronunciation = Math.min(
      100,
      75 + Math.floor(wordCount / 15)
    );

    setFeedback({
      wordCount,
      fillerCount,
      confidence: Math.round(confidence),
      fluency: Math.round(fluency),
      vocabulary: Math.round(vocabulary),
      grammar: Math.round(grammar),
      pronunciation: Math.round(pronunciation)
    });
  };

  const startRecording = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        'Speech Recognition is not supported in this browser. Use Google Chrome.'
      );
      return;
    }

    setTranscript('');
    setFeedback(null);
    setSeconds(0);

    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      let finalTranscript = '';

      for (
        let i = 0;
        i < event.results.length;
        i++
      ) {
        finalTranscript += event.results[i][0].transcript + ' ';
      }

      setTranscript(finalTranscript);
    };

    recognition.start();

    recognitionRef.current = recognition;

    setRecording(true);
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }

    setRecording(false);

    analyzeSpeech(transcript);
  };

  return (
    <div>
      <PageHeader
        title="AI Speaking Practice"
        subtitle="Speak and get instant AI feedback"
      />

      {/* Topic Section */}

      <div className="bg-app-card border border-app-border rounded-2xl p-5 mb-6">
        <h3 className="font-semibold text-white mb-4">
          Select Topic
        </h3>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-4">
          {speakingTopics.map((topic) => (
            <button
              key={topic}
              onClick={() => {
                setSelectedTopic(topic);
                setCustomTopic('');
              }}
              className={`rounded-xl px-4 py-3 text-sm ${
                selectedTopic === topic
                  ? 'bg-violet-600 text-white'
                  : 'bg-white/10 text-white'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        <input
          type="text"
          value={customTopic}
          onChange={(e) =>
            setCustomTopic(e.target.value)
          }
          placeholder="Enter custom topic..."
          className="w-full rounded-xl p-3 bg-white/10 text-white"
        />
      </div>

      {/* Recording Section */}

      <div className="bg-app-card border border-app-border rounded-2xl p-5">

        <h3 className="text-white font-semibold mb-4">
          Speaking Practice
        </h3>

        {activeTopic && (
          <p className="text-gray-400 mb-4">
            Topic:
            <span className="text-white ml-2">
              {activeTopic}
            </span>
          </p>
        )}

        <div className="flex flex-col items-center gap-4">

          <button
            disabled={!activeTopic}
            onClick={
              recording
                ? stopRecording
                : startRecording
            }
            className={`w-20 h-20 rounded-full flex items-center justify-center ${
              recording
                ? 'bg-red-500'
                : 'bg-violet-600'
            }`}
          >
            {recording ? (
              <Square className="text-white" />
            ) : (
              <Mic className="text-white" />
            )}
          </button>

          <p className="text-white">
            {recording
              ? `Recording... ${formatTime(
                  seconds
                )}`
              : 'Click to Start'}
          </p>
        </div>

        {/* Transcript */}

        <div className="mt-6">

          <h4 className="text-white mb-2">
            Speech Transcript
          </h4>

          <textarea
            value={transcript}
            readOnly
            rows={8}
            className="w-full rounded-xl p-4 bg-black/30 text-white border border-gray-700"
            placeholder="Your spoken words will appear here..."
          />
        </div>

        {/* Feedback */}

        {feedback && (
          <div className="mt-6">

            <h4 className="text-white font-semibold mb-4">
              AI Feedback
            </h4>

            <div className="grid md:grid-cols-3 gap-4">

              <Metric
                label="Confidence"
                value={feedback.confidence}
              />

              <Metric
                label="Fluency"
                value={feedback.fluency}
              />

              <Metric
                label="Vocabulary"
                value={feedback.vocabulary}
              />

              <Metric
                label="Grammar"
                value={feedback.grammar}
              />

              <Metric
                label="Pronunciation"
                value={feedback.pronunciation}
              />

              <Metric
                label="Filler Words"
                value={feedback.fillerCount}
              />
            </div>

            <div className="mt-4 text-gray-300">
              <p>
                Word Count:
                <strong>
                  {' '}
                  {feedback.wordCount}
                </strong>
              </p>

              <p>
                Duration:
                <strong>
                  {' '}
                  {formatTime(seconds)}
                </strong>
              </p>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="bg-white/10 rounded-xl p-4 text-center">
      <p className="text-2xl font-bold text-white">
        {value}
      </p>

      <p className="text-sm text-gray-400">
        {label}
      </p>
    </div>
  );
}
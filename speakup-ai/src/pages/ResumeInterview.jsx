import { useState, useRef } from 'react';
import { UploadCloud, FileText, Loader2, X, ChevronRight, Mic } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { mockInterviewTypes } from '../data/mockData';

// Mock question bank pulled together from the existing interview sets to
// stand in for resume-driven generation. A real implementation would parse
// the resume server-side (e.g. extract skills/projects) and generate
// questions from that content via an LLM call.
const questionBank = mockInterviewTypes.flatMap((t) => t.questions);

function generateQuestions() {
  const shuffled = [...questionBank].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 6);
}

export default function ResumeInterview() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | uploading | ready
  const [questions, setQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const inputRef = useRef(null);

  function handleFile(selected) {
    if (!selected) return;
    setFile(selected);
    setStatus('uploading');
    setTimeout(() => {
      setQuestions(generateQuestions());
      setQIndex(0);
      setStatus('ready');
    }, 1600);
  }

  function reset() {
    setFile(null);
    setStatus('idle');
    setQuestions([]);
    setQIndex(0);
  }

  return (
    <div>
      <PageHeader title="Resume Interview" subtitle="Upload your resume and get interview questions tailored to it" />

      {status === 'idle' && (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleFile(e.dataTransfer.files?.[0]);
          }}
          className="bg-app-card border border-dashed border-app-border rounded-2xl p-12 flex flex-col items-center text-center"
        >
          <UploadCloud size={32} className="text-violet-400 mb-4" />
          <p className="text-white font-medium mb-1">Drag and drop your resume here</p>
          <p className="text-app-muted text-sm mb-5">PDF or DOCX, up to 5MB</p>
          <button
            onClick={() => inputRef.current?.click()}
            className="bg-gradient-to-r from-violet-600 to-blue-600 hover:opacity-90 transition-opacity text-white text-sm font-medium px-5 py-2.5 rounded-lg"
          >
            Browse Files
          </button>
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        </div>
      )}

      {status === 'uploading' && (
        <div className="bg-app-card border border-app-border rounded-2xl p-12 flex flex-col items-center text-center">
          <Loader2 size={28} className="text-violet-400 animate-spin mb-4" />
          <p className="text-white font-medium mb-1">Reading {file?.name}</p>
          <p className="text-app-muted text-sm">Generating personalized interview questions...</p>
        </div>
      )}

      {status === 'ready' && (
        <div>
          <div className="bg-app-card border border-app-border rounded-2xl p-4 flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <FileText size={18} className="text-violet-400" />
              <span className="text-sm text-white">{file?.name}</span>
            </div>
            <button onClick={reset} className="text-app-muted hover:text-white">
              <X size={18} />
            </button>
          </div>

          <div className="bg-app-card border border-app-border rounded-2xl p-6">
            <p className="text-xs text-app-muted mb-2">
              Question {qIndex + 1} of {questions.length}
            </p>
            <div className="w-full h-1.5 bg-white/5 rounded-full mb-6 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-violet-500 to-blue-500 transition-all"
                style={{ width: `${((qIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
            <p className="text-lg font-medium text-white mb-8">{questions[qIndex]}</p>
            <div className="flex items-center justify-between">
              <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 transition-colors text-white text-sm font-medium px-5 py-2.5 rounded-lg">
                <Mic size={16} /> Record Answer
              </button>
              {qIndex + 1 < questions.length ? (
                <button
                  onClick={() => setQIndex((i) => i + 1)}
                  className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 hover:opacity-90 transition-opacity text-white text-sm font-medium px-5 py-2.5 rounded-lg"
                >
                  Next Question <ChevronRight size={16} />
                </button>
              ) : (
                <button
                  onClick={reset}
                  className="bg-blue-600 hover:bg-blue-500 transition-colors text-white text-sm font-medium px-5 py-2.5 rounded-lg"
                >
                  Finish
                </button>
              )}
            </div>
          </div>

          <p className="text-app-muted text-xs mt-4">
            These questions are pulled from a general question bank for this prototype. Real resume-aware
            generation needs server-side parsing of the file content plus an LLM call.
          </p>
        </div>
      )}
    </div>
  );
}

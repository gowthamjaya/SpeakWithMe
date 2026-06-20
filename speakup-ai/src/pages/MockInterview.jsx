import { useState, useEffect, useRef } from 'react';
import {
  MessageSquare,
  Briefcase,
  TrendingUp,
  ChevronRight,
  ArrowLeft,
  Mic,
  Square
} from 'lucide-react';

import PageHeader from '../components/common/PageHeader';
import { mockInterviewTypes } from '../data/mockData';

const iconMap = {
  hr: MessageSquare,
  technical: Briefcase,
  managerial: TrendingUp,
};

const colorMap = {
  blue: 'from-blue-500 to-blue-600',
  pink: 'from-pink-500 to-rose-500',
  orange: 'from-orange-500 to-amber-500',
};

export default function MockInterview() {
  const [activeType, setActiveType] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [finished, setFinished] = useState(false);

  const [answer, setAnswer] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [isRecording, setIsRecording] = useState(false);

 const recognitionRef = useRef(null);
const finalTranscriptRef = useRef('');
useEffect(() => {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) return;

  const recognition = new SpeechRecognition();

  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = 'en-US';
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    let interimTranscript = '';

    for (
      let i = event.resultIndex;
      i < event.results.length;
      i++
    ) {
      const transcript = event.results[i][0].transcript;

      if (event.results[i].isFinal) {
        finalTranscriptRef.current += transcript + ' ';
      } else {
        interimTranscript += transcript;
      }
    }

    setAnswer(
      finalTranscriptRef.current + interimTranscript
    );
  };

  recognition.onerror = (event) => {
    console.error('Speech recognition error:', event.error);
    setIsRecording(false);
  };

  recognition.onend = () => {
    setIsRecording(false);
  };

  recognitionRef.current = recognition;
}, []);

  function startRecording() {
  if (!recognitionRef.current) {
    alert(
      'Speech Recognition is not supported in your browser.'
    );
    return;
  }

  finalTranscriptRef.current = '';
  setAnswer('');
  setAnalysis(null);

  recognitionRef.current.start();
  setIsRecording(true);
}
  function stopRecording() {
  recognitionRef.current?.stop();
  setIsRecording(false);
}

  function selectType(type) {
    setActiveType(type);
    setQuestionIndex(0);
    setFinished(false);
    setAnswer('');
    setAnalysis(null);
  }

  function exitFlow() {
    setActiveType(null);
    setAnswer('');
    setAnalysis(null);
  }

  function nextQuestion() {
    setAnswer('');
    setAnalysis(null);

    if (questionIndex + 1 < activeType.questions.length) {
      setQuestionIndex((prev) => prev + 1);
    } else {
      setFinished(true);
    }
  }

  function generateIdealAnswer(question, type) {
    const q = question.toLowerCase();

    if (type.id === 'hr') {
      if (q.includes('tell me about yourself')) {
        return `I am a Computer Science Engineering student with a strong interest in software development and problem-solving. I have worked on projects involving web development and AI-based systems. I enjoy learning new technologies and continuously improving my technical and communication skills.`;
      }

      if (q.includes('strength')) {
        return `My strengths include adaptability, teamwork, and quick learning. I enjoy solving challenges and working collaboratively. One area I am improving is public speaking, and I actively practice communication skills.`;
      }

      return `A good HR answer should be professional, concise, and supported by real experiences.`;
    }

    if (type.id === 'technical') {
      if (q.includes('project')) {
        return `One of my projects is an AI-powered communication skills platform. It includes mock interviews, speech analysis, pronunciation tracking, and progress monitoring. The frontend was built using React and speech recognition technologies.`;
      }

      if (q.includes('sql')) {
        return `INNER JOIN returns matching rows from both tables. LEFT JOIN returns all records from the left table and matching records from the right table. RIGHT JOIN works oppositely, while FULL JOIN returns all records from both tables.`;
      }

      return `A strong technical answer should explain concepts clearly, include examples, and demonstrate practical knowledge.`;
    }

    if (type.id === 'managerial') {
      return `I believe effective management involves communication, planning, prioritization, teamwork, and accountability. I focus on understanding team goals and ensuring everyone contributes effectively.`;
    }

    return `A strong answer should directly address the question, include relevant examples, and demonstrate confidence.`;
  }

  function analyzeAnswer() {
    if (!answer.trim()) {
      alert('Please provide an answer first.');
      return;
    }

    const words = answer.trim().split(/\s+/);
    const wordCount = words.length;

    const confidence = Math.min(
      100,
      Math.max(40, Math.round(wordCount * 1.5))
    );

    const fluency = Math.min(
      100,
      Math.max(50, 70 + Math.floor(Math.random() * 25))
    );

    const relevance = Math.min(
      100,
      Math.max(50, 75 + Math.floor(Math.random() * 20))
    );

    const overall = Math.round(
      (confidence + fluency + relevance) / 3
    );

    let feedback = '';

    if (overall >= 85) {
      feedback =
        'Excellent answer. Your response was clear, structured, and relevant.';
    } else if (overall >= 70) {
      feedback =
        'Good answer. Add more examples and specific details to strengthen your response.';
    } else {
      feedback =
        'Try speaking more confidently and providing detailed examples to support your points.';
    }

    setAnalysis({
      confidence,
      fluency,
      relevance,
      overall,
      feedback,
      idealAnswer: generateIdealAnswer(
        activeType.questions[questionIndex],
        activeType
      ),
    });
  }

  if (activeType) {
    return (
      <div>
        <button
          onClick={exitFlow}
          className="flex items-center gap-2 text-app-muted hover:text-white text-sm mb-5"
        >
          <ArrowLeft size={16} />
          Back to Mock Interview
        </button>

        <PageHeader
          title={activeType.title}
          subtitle={activeType.description}
        />

        {!finished ? (
          <div className="bg-app-card border border-app-border rounded-2xl p-6">
            <p className="text-xs text-app-muted mb-2">
              Question {questionIndex + 1} of{' '}
              {activeType.questions.length}
            </p>

            <div className="w-full h-1.5 bg-white/5 rounded-full mb-6 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-violet-500 to-blue-500 transition-all"
                style={{
                  width: `${
                    ((questionIndex + 1) /
                      activeType.questions.length) *
                    100
                  }%`,
                }}
              />
            </div>

            <h3 className="text-xl text-white font-semibold mb-6">
              {activeType.questions[questionIndex]}
            </h3>

            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Speak or type your answer here..."
              className="w-full min-h-[180px] bg-black/20 border border-app-border rounded-xl p-4 text-white resize-none mb-5"
            />

            <div className="flex flex-wrap gap-3 mb-5">
              {!isRecording ? (
                <button
                  onClick={startRecording}
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-5 py-2.5 rounded-lg"
                >
                  <Mic size={16} />
                  Start Recording
                </button>
              ) : (
                <button
                  onClick={stopRecording}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-5 py-2.5 rounded-lg"
                >
                  <Square size={16} />
                  Stop Recording
                </button>
              )}

              <button
                onClick={analyzeAnswer}
                className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg"
              >
                Get Score
              </button>
            </div>

            {analysis && (
              <div className="border border-app-border rounded-xl p-5 mb-6">
                <h3 className="text-xl font-semibold text-white mb-4">
                  AI Evaluation
                </h3>

                <div className="grid md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-black/20 p-4 rounded-lg">
                    <p className="text-app-muted text-sm">
                      Confidence
                    </p>
                    <p className="text-2xl text-white font-bold">
                      {analysis.confidence}%
                    </p>
                  </div>

                  <div className="bg-black/20 p-4 rounded-lg">
                    <p className="text-app-muted text-sm">
                      Fluency
                    </p>
                    <p className="text-2xl text-white font-bold">
                      {analysis.fluency}%
                    </p>
                  </div>

                  <div className="bg-black/20 p-4 rounded-lg">
                    <p className="text-app-muted text-sm">
                      Relevance
                    </p>
                    <p className="text-2xl text-white font-bold">
                      {analysis.relevance}%
                    </p>
                  </div>

                  <div className="bg-black/20 p-4 rounded-lg">
                    <p className="text-app-muted text-sm">
                      Overall
                    </p>
                    <p className="text-2xl text-green-400 font-bold">
                      {analysis.overall}%
                    </p>
                  </div>
                </div>

                <div className="mb-5">
                  <h4 className="text-green-400 font-semibold mb-2">
                    Feedback
                  </h4>

                  <p className="text-app-muted">
                    {analysis.feedback}
                  </p>
                </div>

                <div>
                  <h4 className="text-blue-400 font-semibold mb-2">
                    Ideal Answer
                  </h4>

                  <p className="text-app-muted leading-relaxed">
                    {analysis.idealAnswer}
                  </p>
                </div>
              </div>
            )}

            <div className="flex justify-end">
              <button
                onClick={nextQuestion}
                className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 hover:opacity-90 text-white px-5 py-2.5 rounded-lg"
              >
                {questionIndex + 1 < activeType.questions.length
                  ? 'Next Question'
                  : 'Finish'}

                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-app-card border border-app-border rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-semibold text-white mb-3">
              Interview Complete 🎉
            </h3>

            <p className="text-app-muted mb-6">
              You completed all{' '}
              {activeType.questions.length} questions in the{' '}
              {activeType.title}.
            </p>

            <button
              onClick={exitFlow}
              className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg"
            >
              Choose Another Interview
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Mock Interview"
        subtitle="Practice with AI-generated questions and get evaluated"
      />

      <div className="grid lg:grid-cols-3 gap-5">
        {mockInterviewTypes.map((type) => {
          const Icon = iconMap[type.id];

          return (
            <button
              key={type.id}
              onClick={() => selectType(type)}
              className="text-left bg-app-card border border-app-border rounded-2xl p-6 hover:border-violet-500/40 hover:-translate-y-1 transition-all"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorMap[type.color]} flex items-center justify-center mb-5`}
              >
                <Icon size={22} className="text-white" />
              </div>

              <h3 className="text-lg font-semibold text-white mb-2">
                {type.title}
              </h3>

              <p className="text-app-muted text-sm mb-5">
                {type.description}
              </p>

              <span className="text-blue-400 text-sm font-medium inline-flex items-center gap-1">
                {type.questionCount} Questions
                <ChevronRight size={14} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
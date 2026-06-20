import { useState } from 'react';
import { BookOpen, ArrowLeft, ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { vocabularySets } from '../data/mockData';

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function buildQuiz(words) {
  return words.map((w) => {
    const distractors = shuffle(words.filter((x) => x.word !== w.word))
      .slice(0, 3)
      .map((x) => x.meaning);
    const options = shuffle([w.meaning, ...distractors]);
    return { word: w.word, options, correctAnswer: w.meaning };
  });
}

export default function Vocabulary() {
  const [activeSet, setActiveSet] = useState(null);
  const [mode, setMode] = useState('flashcards'); // flashcards | quiz
  const [cardIndex, setCardIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const [quiz, setQuiz] = useState([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  function openSet(set) {
    setActiveSet(set);
    setMode('flashcards');
    setCardIndex(0);
    setRevealed(false);
  }

  function startQuiz() {
    setQuiz(buildQuiz(activeSet.words));
    setQuizIndex(0);
    setSelected(null);
    setScore(0);
    setQuizDone(false);
    setMode('quiz');
  }

  function answer(option) {
    if (selected) return;
    setSelected(option);
    if (option === quiz[quizIndex].correctAnswer) setScore((s) => s + 1);
  }

  function nextQuizQuestion() {
    if (quizIndex + 1 < quiz.length) {
      setQuizIndex((i) => i + 1);
      setSelected(null);
    } else {
      setQuizDone(true);
    }
  }

  if (!activeSet) {
    return (
      <div>
        <PageHeader title="Vocabulary" subtitle="Build your word bank with topic-based sets and quizzes" />
        <div className="grid lg:grid-cols-2 gap-5">
          {vocabularySets.map((set) => (
            <button
              key={set.id}
              onClick={() => openSet(set)}
              className="text-left bg-app-card border border-app-border rounded-2xl p-6 hover:border-violet-500/40 hover:-translate-y-0.5 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center mb-4">
                <BookOpen size={20} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-1">{set.title}</h3>
              <p className="text-app-muted text-sm mb-3">{set.description}</p>
              <span className="text-blue-400 text-sm font-medium">{set.words.length} words</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={() => setActiveSet(null)}
        className="flex items-center gap-2 text-app-muted hover:text-white text-sm mb-5"
      >
        <ArrowLeft size={16} /> Back to Vocabulary
      </button>

      <PageHeader title={activeSet.title} subtitle={activeSet.description} />

      <div className="flex items-center gap-2 mb-5">
        <button
          onClick={() => {
            setMode('flashcards');
            setCardIndex(0);
            setRevealed(false);
          }}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            mode === 'flashcards' ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white' : 'bg-white/5 text-app-muted hover:text-white'
          }`}
        >
          Flashcards
        </button>
        <button
          onClick={startQuiz}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            mode === 'quiz' ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white' : 'bg-white/5 text-app-muted hover:text-white'
          }`}
        >
          Take Quiz
        </button>
      </div>

      {mode === 'flashcards' && (
        <div className="bg-app-card border border-app-border rounded-2xl p-8">
          <p className="text-xs text-app-muted mb-5 text-center">
            Card {cardIndex + 1} of {activeSet.words.length}
          </p>
          <button
            onClick={() => setRevealed((r) => !r)}
            className="w-full min-h-[180px] flex flex-col items-center justify-center text-center bg-white/5 rounded-2xl px-6 mb-6 hover:bg-white/10 transition-colors"
          >
            {!revealed ? (
              <p className="text-2xl font-bold text-white">{activeSet.words[cardIndex].word}</p>
            ) : (
              <div>
                <p className="text-white font-medium mb-2">{activeSet.words[cardIndex].meaning}</p>
                <p className="text-app-muted text-sm italic">"{activeSet.words[cardIndex].example}"</p>
              </div>
            )}
            <p className="text-app-muted text-xs mt-4 flex items-center gap-1">
              <RotateCw size={12} /> Tap to flip
            </p>
          </button>
          <div className="flex items-center justify-between">
            <button
              disabled={cardIndex === 0}
              onClick={() => {
                setCardIndex((i) => i - 1);
                setRevealed(false);
              }}
              className="flex items-center gap-1 text-app-muted hover:text-white disabled:opacity-30 text-sm font-medium"
            >
              <ChevronLeft size={16} /> Previous
            </button>
            <button
              disabled={cardIndex === activeSet.words.length - 1}
              onClick={() => {
                setCardIndex((i) => i + 1);
                setRevealed(false);
              }}
              className="flex items-center gap-1 text-app-muted hover:text-white disabled:opacity-30 text-sm font-medium"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      {mode === 'quiz' && quiz.length > 0 && !quizDone && (
        <div className="bg-app-card border border-app-border rounded-2xl p-6">
          <p className="text-xs text-app-muted mb-2">
            Question {quizIndex + 1} of {quiz.length}
          </p>
          <div className="w-full h-1.5 bg-white/5 rounded-full mb-6 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-500 to-blue-500 transition-all"
              style={{ width: `${((quizIndex + 1) / quiz.length) * 100}%` }}
            />
          </div>
          <p className="text-lg font-medium text-white mb-6">
            What does <span className="text-violet-400">"{quiz[quizIndex].word}"</span> mean?
          </p>
          <div className="space-y-3 mb-6">
            {quiz[quizIndex].options.map((option) => {
              const isCorrect = option === quiz[quizIndex].correctAnswer;
              const isSelected = option === selected;
              let style = 'bg-white/5 hover:bg-white/10 text-white';
              if (selected) {
                if (isCorrect) style = 'bg-emerald-500/20 border border-emerald-500 text-white';
                else if (isSelected) style = 'bg-red-500/20 border border-red-500 text-white';
                else style = 'bg-white/5 text-app-muted';
              }
              return (
                <button
                  key={option}
                  onClick={() => answer(option)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-colors ${style}`}
                >
                  {option}
                </button>
              );
            })}
          </div>
          <div className="flex justify-end">
            <button
              disabled={!selected}
              onClick={nextQuizQuestion}
              className="bg-gradient-to-r from-violet-600 to-blue-600 hover:opacity-90 disabled:opacity-30 transition-opacity text-white text-sm font-medium px-5 py-2.5 rounded-lg"
            >
              {quizIndex + 1 < quiz.length ? 'Next Question' : 'See Results'}
            </button>
          </div>
        </div>
      )}

      {mode === 'quiz' && quizDone && (
        <div className="bg-app-card border border-app-border rounded-2xl p-8 text-center">
          <h3 className="text-xl font-semibold text-white mb-2">Quiz Complete</h3>
          <p className="text-4xl font-bold text-white my-4">
            {score}/{quiz.length}
          </p>
          <p className="text-app-muted mb-6">
            {score === quiz.length ? 'Perfect score! These words are locked in.' : 'Review the flashcards again to lock in the rest.'}
          </p>
          <button
            onClick={startQuiz}
            className="bg-blue-600 hover:bg-blue-500 transition-colors text-white text-sm font-medium px-5 py-2.5 rounded-lg"
          >
            Retake Quiz
          </button>
        </div>
      )}
    </div>
  );
}

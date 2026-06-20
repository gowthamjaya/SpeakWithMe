import { useState } from 'react';
import { FileText, ArrowLeft, Check, X } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { grammarCategories } from '../data/mockData';

export default function Grammar() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  function openCategory(category) {
    setActiveCategory(category);
    setQIndex(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  }

  function answer(index) {
    if (selected !== null) return;
    setSelected(index);
    if (index === activeCategory.questions[qIndex].correctIndex) setScore((s) => s + 1);
  }

  function next() {
    if (qIndex + 1 < activeCategory.questions.length) {
      setQIndex((i) => i + 1);
      setSelected(null);
    } else {
      setDone(true);
    }
  }

  if (!activeCategory) {
    return (
      <div>
        <PageHeader title="Grammar" subtitle="Targeted drills based on common spoken-English mistakes" />
        <div className="grid lg:grid-cols-2 gap-5">
          {grammarCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => openCategory(category)}
              className="text-left bg-app-card border border-app-border rounded-2xl p-6 hover:border-violet-500/40 hover:-translate-y-0.5 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-4">
                <FileText size={20} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-1">{category.title}</h3>
              <p className="text-app-muted text-sm mb-3">{category.description}</p>
              <span className="text-blue-400 text-sm font-medium">{category.questions.length} questions</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const question = activeCategory.questions[qIndex];

  return (
    <div>
      <button
        onClick={() => setActiveCategory(null)}
        className="flex items-center gap-2 text-app-muted hover:text-white text-sm mb-5"
      >
        <ArrowLeft size={16} /> Back to Grammar
      </button>

      <PageHeader title={activeCategory.title} subtitle={activeCategory.description} />

      {!done ? (
        <div className="bg-app-card border border-app-border rounded-2xl p-6">
          <p className="text-xs text-app-muted mb-2">
            Question {qIndex + 1} of {activeCategory.questions.length}
          </p>
          <div className="w-full h-1.5 bg-white/5 rounded-full mb-6 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-500 to-blue-500 transition-all"
              style={{ width: `${((qIndex + 1) / activeCategory.questions.length) * 100}%` }}
            />
          </div>
          <p className="text-lg font-medium text-white mb-6">{question.question}</p>
          <div className="space-y-3 mb-2">
            {question.options.map((option, i) => {
              const isCorrect = i === question.correctIndex;
              const isSelected = i === selected;
              let style = 'bg-white/5 hover:bg-white/10 text-white';
              if (selected !== null) {
                if (isCorrect) style = 'bg-emerald-500/20 border border-emerald-500 text-white';
                else if (isSelected) style = 'bg-red-500/20 border border-red-500 text-white';
                else style = 'bg-white/5 text-app-muted';
              }
              return (
                <button
                  key={option}
                  onClick={() => answer(i)}
                  className={`w-full flex items-center justify-between text-left px-4 py-3 rounded-xl text-sm transition-colors ${style}`}
                >
                  {option}
                  {selected !== null && isCorrect && <Check size={16} className="text-emerald-400" />}
                  {selected !== null && isSelected && !isCorrect && <X size={16} className="text-red-400" />}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <p className="text-sm text-app-muted bg-white/5 rounded-xl p-4 mt-4">{question.explanation}</p>
          )}

          <div className="flex justify-end mt-5">
            <button
              disabled={selected === null}
              onClick={next}
              className="bg-gradient-to-r from-violet-600 to-blue-600 hover:opacity-90 disabled:opacity-30 transition-opacity text-white text-sm font-medium px-5 py-2.5 rounded-lg"
            >
              {qIndex + 1 < activeCategory.questions.length ? 'Next Question' : 'See Results'}
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-app-card border border-app-border rounded-2xl p-8 text-center">
          <h3 className="text-xl font-semibold text-white mb-2">Drill Complete</h3>
          <p className="text-4xl font-bold text-white my-4">
            {score}/{activeCategory.questions.length}
          </p>
          <button
            onClick={() => openCategory(activeCategory)}
            className="bg-blue-600 hover:bg-blue-500 transition-colors text-white text-sm font-medium px-5 py-2.5 rounded-lg"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}

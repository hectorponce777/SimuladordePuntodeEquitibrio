import React, { useState } from 'react';
import { QUIZ_QUESTIONS, QuizQuestion } from '../types';
import { HelpCircle, CheckCircle2, AlertCircle, RotateCcw, ArrowRight, Play } from 'lucide-react';

interface QuizSectionProps {
  onApplyQuizShifts: (demandShift: number, supplyShift: number) => void;
}

export const QuizSection: React.FC<QuizSectionProps> = ({ onApplyQuizShifts }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];

  const handleOptionSelect = (optionId: string) => {
    if (isAnswered) return;
    setSelectedOptionId(optionId);
  };

  const handleSubmitAnswer = () => {
    if (selectedOptionId === null || isAnswered) return;
    const isCorrect = selectedOptionId === currentQuestion.correctOptionId;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    setIsAnswered(true);

    // Auto-apply shifts to the graph when answered so the student sees the simulation!
    const selectedObj = currentQuestion.options.find(o => o.id === selectedOptionId);
    if (selectedObj) {
      onApplyQuizShifts(selectedObj.demandShift, selectedObj.supplyShift);
    }
  };

  const handleNext = () => {
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOptionId(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedOptionId(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
    onApplyQuizShifts(0, 0); // reset state to normal
  };

  // Quick helper to preview action
  const handleSimulateOption = (opt: any) => {
    onApplyQuizShifts(opt.demandShift, opt.supplyShift);
  };

  if (quizFinished) {
    return (
      <div id="quiz-finished-container" className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
        <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 mb-3">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="font-bold text-gray-800 text-base">¡Reto de Economía Completado!</h3>
        <p className="text-xs text-gray-500 mt-1 max-w-sm">
          Has respondido y simulado las fuerzas del mercado. Tu puntuación final es:
        </p>
        <div className="my-4 text-3xl font-extrabold text-indigo-600 font-sans">
          {score} / {QUIZ_QUESTIONS.length}
        </div>
        <p className="text-xs text-slate-400 mb-4 italic">
          {score === QUIZ_QUESTIONS.length 
            ? '¡Excelente! Eres todo un experto en microeconomía.' 
            : '¡Buen intento! Sigue practicando interpretando las curvas.'}
        </p>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold py-2.5 px-5 rounded-xl transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Volver a Empezar
        </button>
      </div>
    );
  }

  return (
    <div id="quiz-panel" className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 id="quiz-title" className="text-sm font-bold text-gray-800 tracking-tight flex items-center gap-1.5">
          <HelpCircle className="w-4 h-4 text-indigo-500" />
          Modo Desafío Académico
        </h3>
        <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
          Pregunta {currentIdx + 1} de {QUIZ_QUESTIONS.length}
        </span>
      </div>

      <div className="mb-4">
        <span className="text-[10.5px] font-semibold text-indigo-600 bg-indigo-50/50 px-2 py-0.5 rounded-md inline-block mb-1.5">
          {currentQuestion.context}
        </span>
        <h4 className="text-xs font-bold text-slate-800 leading-relaxed">
          {currentQuestion.question}
        </h4>
      </div>

      {/* QUIZ OPTIONS */}
      <div id="quiz-options-list" className="space-y-2 mb-4">
        {currentQuestion.options.map((option) => {
          const isSelected = selectedOptionId === option.id;
          let optionStyle = 'border-slate-100 bg-slate-50/50 hover:border-slate-300';
          
          if (isSelected) {
            optionStyle = 'border-indigo-600 bg-indigo-50/30 ring-1 ring-indigo-500';
          }

          if (isAnswered) {
            if (option.id === currentQuestion.correctOptionId) {
              optionStyle = 'border-emerald-500 bg-emerald-50/20 ring-1 ring-emerald-500';
            } else if (isSelected) {
              optionStyle = 'border-rose-500 bg-rose-50/20 ring-1 ring-rose-500';
            } else {
              optionStyle = 'border-slate-100 bg-slate-50/30 opacity-60';
            }
          }

          return (
            <div
              key={option.id}
              onClick={() => handleOptionSelect(option.id)}
              className={`p-3 rounded-xl border transition-all text-left text-xs cursor-pointer flex items-center justify-between gap-3 ${optionStyle}`}
            >
              <div className="flex-1">
                <div className="font-semibold text-slate-800 flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center font-mono text-[9px] text-slate-700">
                    {option.id.toUpperCase()}
                  </span>
                  <span>{option.text}</span>
                </div>
                <div className="text-[10.5px] text-slate-500 mt-1 pl-5">
                  {option.description}
                </div>
              </div>

              {!isAnswered && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSimulateOption(option);
                  }}
                  title="Presionar para simular este cambio en el gráfico"
                  className="p-1 px-1.5 rounded-md hover:bg-slate-200 text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-0.5 text-[9px] font-mono border border-slate-200"
                >
                  <Play className="w-2.5 h-2.5" /> PROBAR
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* BUTTONS CONTAINER */}
      {!isAnswered ? (
        <button
          onClick={handleSubmitAnswer}
          disabled={selectedOptionId === null}
          className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            selectedOptionId === null
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
              : 'bg-indigo-600 text-white hover:bg-indigo-700'
          }`}
        >
          <span>Confirmar Respuesta</span>
        </button>
      ) : (
        <div id="answer-feedback" className="space-y-3">
          {/* FEEDBACK MASSAGE BOX */}
          <div className={`p-3 rounded-xl border text-xs leading-relaxed ${
            selectedOptionId === currentQuestion.correctOptionId
              ? 'bg-emerald-50/50 border-emerald-100 text-emerald-950'
              : 'bg-rose-50/50 border-rose-100 text-rose-950'
          }`}>
            <p className="flex items-start gap-1.5">
              {selectedOptionId === currentQuestion.correctOptionId ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              )}
              <span>{currentQuestion.explanation}</span>
            </p>
          </div>

          <button
            onClick={handleNext}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>
              {currentIdx === QUIZ_QUESTIONS.length - 1 ? 'Finalizar Desafío' : 'Siguiente Pregunta'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

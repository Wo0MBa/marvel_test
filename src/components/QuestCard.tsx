import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Crosshair,
  Sparkles,
  HelpCircle,
  Zap,
  Target,
  FileSearch,
  CheckCircle,
  Eye,
  EyeOff,
} from 'lucide-react';
import { QuestStage } from '../types';
import { soundManager } from '../utils/sound';

interface QuestCardProps {
  stage: QuestStage;
  selectedOption: number | null;
  onSelectOption: (index: number) => void;
  onSubmitAnswer: () => void;
  isSubmitting?: boolean;
}

export const QuestCard: React.FC<QuestCardProps> = ({
  stage,
  selectedOption,
  onSelectOption,
  onSubmitAnswer,
  isSubmitting = false,
}) => {
  const [highlightedSentence, setHighlightedSentence] = useState<number | null>(null);
  const [showJarvisScanner, setShowJarvisScanner] = useState<boolean>(false);

  const getPunctuationColor = () => {
    switch (stage.punctuation_type) {
      case 'тире':
        return 'text-cyan-400 bg-cyan-950/80 border-cyan-500/40';
      case 'двоеточие':
        return 'text-amber-400 bg-amber-950/80 border-amber-500/40';
      case 'запятая':
        return 'text-rose-400 bg-rose-950/80 border-rose-500/40';
    }
  };

  // Helper to render text with glowing highlighted punctuation marks
  const renderSentenceText = (text: string, type: 'тире' | 'двоеточие' | 'запятая') => {
    if (type === 'тире') {
      // replace dash with stylized tag
      const parts = text.split(/( — | - )/g);
      return parts.map((part, i) => {
        if (part === ' — ' || part === ' - ') {
          return (
            <span
              key={i}
              className="inline-block px-1.5 py-0.5 mx-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-400/50 shadow-sm"
            >
              —
            </span>
          );
        }
        return part;
      });
    }

    if (type === 'двоеточие') {
      const parts = text.split(/(:)/g);
      return parts.map((part, i) => {
        if (part === ':') {
          return (
            <span
              key={i}
              className="inline-block px-1.5 py-0.5 mx-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-400/50 shadow-sm"
            >
              :
            </span>
          );
        }
        return part;
      });
    }

    if (type === 'запятая') {
      const parts = text.split(/(,)/g);
      return parts.map((part, i) => {
        if (part === ',') {
          return (
            <span
              key={i}
              className="inline-block px-1 py-0.2 mx-0.2 rounded bg-rose-500/20 text-rose-300 font-bold border border-rose-400/50"
            >
              ,
            </span>
          );
        }
        return part;
      });
    }

    return text;
  };

  return (
    <motion.div
      key={stage.id}
      initial={{ opacity: 0, scale: 0.96, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -20 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="w-full max-w-6xl mx-auto px-2 sm:px-6 mb-8"
    >
      <div className="relative bg-slate-900/70 backdrop-blur-xl border border-cyan-500/30 rounded-xl p-4 sm:p-6 shadow-2xl overflow-hidden">
        {/* Hologram top scanning beam */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse" />

        {/* Ambient Corner Decors */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-cyan-400" />
        <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-cyan-400" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-cyan-400" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-cyan-400" />

        {/* Header: Hero Title & Location */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-500/20 pb-3 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30 uppercase">
                {stage.location}
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                // ТАКТИЧЕСКИЙ ПРОТОКОЛ #{stage.id}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-heading font-black text-white tracking-wide flex items-center gap-2">
              <span>{stage.hero_title}</span>
            </h2>
          </div>

          {/* Target Punctuation Badge */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-hud font-bold text-slate-400">ЦЕЛЕВОЙ ЗНАК:</span>
            <span className={`text-xs font-hud font-bold uppercase px-3 py-1 rounded border shadow-sm ${getPunctuationColor()}`}>
              {stage.punctuation_type}
            </span>
          </div>
        </div>

        {/* Narrative / Briefing Box */}
        <div className="relative bg-slate-950/80 border-l-4 border-cyan-400 rounded-r-lg p-3 sm:p-4 mb-5 text-sm sm:text-base text-slate-200 leading-relaxed font-sans">
          <div className="flex items-start gap-3">
            <Crosshair className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-hud font-bold text-cyan-400 uppercase block mb-0.5">
                ОПЕРАТИВНАЯ СВОДКА J.A.R.V.I.S.
              </span>
              <p className="text-slate-300">{stage.narrative}</p>
            </div>
          </div>
        </div>

        {/* EGE Text Container: 4-6 Numbered Sentences */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-xs font-hud font-bold text-slate-300 uppercase">
              <FileSearch className="w-4 h-4 text-cyan-400" />
              <span>АНАЛИЗИРУЕМЫЙ ТЕКСТ (ЗАДАНИЕ 21):</span>
            </div>

            {/* J.A.R.V.I.S. Scanner Toggle */}
            <button
              onClick={() => {
                soundManager.playHoloClick();
                setShowJarvisScanner(!showJarvisScanner);
              }}
              className="flex items-center gap-1 text-xs font-hud text-cyan-400 hover:text-cyan-200 transition-colors"
            >
              {showJarvisScanner ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>СКРЫТЬ СИНТАКСИЧЕСКИЙ СКАНЕР</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>ВКЛЮЧИТЬ СКАНЕР J.A.R.V.I.S.</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-2">
            {stage.ege_text.map((item) => {
              const isHovered = highlightedSentence === item.num;
              return (
                <div
                  key={item.num}
                  onMouseEnter={() => setHighlightedSentence(item.num)}
                  onMouseLeave={() => setHighlightedSentence(null)}
                  className={`p-3 rounded-lg border transition-all duration-200 ${
                    isHovered
                      ? 'bg-slate-800/90 border-cyan-400/80 shadow-md shadow-cyan-500/10 scale-[1.005]'
                      : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="flex items-center justify-center w-6 h-6 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold shrink-0 mt-0.5">
                      ({item.num})
                    </span>
                    <div className="flex-1">
                      <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                        {renderSentenceText(item.text, stage.punctuation_type)}
                      </p>

                      {/* J.A.R.V.I.S. Sentence Hint if scanner active */}
                      <AnimatePresence>
                        {showJarvisScanner && item.ruleHint && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-2 text-xs font-mono text-cyan-300/90 bg-cyan-950/40 px-2.5 py-1 rounded border border-cyan-500/20 flex items-center gap-1.5"
                          >
                            <Sparkles className="w-3 h-3 text-cyan-400 shrink-0" />
                            <span>{item.ruleHint}</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Task 21 Formulation Question */}
        <div className="bg-cyan-950/30 border border-cyan-500/30 rounded-lg p-3.5 mb-5 flex items-start gap-3">
          <HelpCircle className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-hud font-bold text-cyan-400 uppercase block mb-1">
              ФОРМУЛИРОВКА ЗАДАЧИ
            </span>
            <p className="text-sm sm:text-base font-medium text-white">{stage.question}</p>
          </div>
        </div>

        {/* Options Selection Grid */}
        <div className="mb-6">
          <div className="text-xs font-hud font-bold text-slate-400 uppercase mb-2.5 flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-rose-400" />
            <span>ВЫБЕРИТЕ ПРАВИЛЬНУЮ КОМБИНАЦИЮ НОМЕРОВ:</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {stage.options.map((option, index) => {
              const isSelected = selectedOption === index;
              return (
                <button
                  key={index}
                  onClick={() => {
                    soundManager.playHoloClick();
                    onSelectOption(index);
                  }}
                  className={`relative p-3 sm:p-4 rounded-xl border text-center font-heading font-black text-lg sm:text-xl transition-all duration-200 ${
                    isSelected
                      ? 'bg-gradient-to-br from-cyan-600/40 to-blue-700/40 border-cyan-400 text-white shadow-lg shadow-cyan-500/30 scale-102 ring-2 ring-cyan-400/50'
                      : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-cyan-500/40 hover:bg-slate-900/80 hover:text-white'
                  }`}
                >
                  {/* Radio tick indicator */}
                  <div className="absolute top-2 right-2">
                    {isSelected ? (
                      <CheckCircle className="w-4 h-4 text-cyan-400" />
                    ) : (
                      <div className="w-3.5 h-3.5 rounded-full border border-slate-700" />
                    )}
                  </div>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Launch Superpower Action Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-800">
          <div className="text-xs text-slate-400 font-mono flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>
              {selectedOption !== null
                ? 'ПРОТОКОЛ ВЫБРАН: НАЖМИТЕ ДЛЯ АКТИВАЦИИ УДАРА'
                : 'ВЫБЕРИТЕ ВАРИАНТ ДЛЯ СИНХРОНИЗАЦИИ ОРУЖИЯ'}
            </span>
          </div>

          <button
            onClick={onSubmitAnswer}
            disabled={selectedOption === null || isSubmitting}
            className={`w-full sm:w-auto px-8 py-3 rounded-lg font-heading font-bold text-sm tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 ${
              selectedOption !== null && !isSubmitting
                ? 'bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 hover:from-rose-500 hover:to-red-600 text-white shadow-lg shadow-rose-600/30 hover:shadow-rose-600/50 cursor-pointer scale-102 glitch-hover'
                : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>АКТИВИРОВАТЬ СУПЕРСПОСОБНОСТЬ</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

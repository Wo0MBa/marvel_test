import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldAlert,
  Sparkles,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Zap,
  BookOpen,
} from 'lucide-react';
import { QuestStage } from '../types';

interface ActionFeedbackModalProps {
  isOpen: boolean;
  isSuccess: boolean;
  stage: QuestStage;
  onNextStage: () => void;
  onRetry: () => void;
  isLastStage: boolean;
  damageTaken?: number;
}

export const ActionFeedbackModal: React.FC<ActionFeedbackModalProps> = ({
  isOpen,
  isSuccess,
  stage,
  onNextStage,
  onRetry,
  isLastStage,
  damageTaken = 20,
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className={`relative w-full max-w-2xl bg-slate-900 border rounded-2xl p-5 sm:p-7 shadow-2xl overflow-hidden ${
            isSuccess
              ? 'border-cyan-400 shadow-cyan-500/20'
              : 'border-rose-500 shadow-rose-500/30'
          }`}
        >
          {/* Hologram top laser line */}
          <div
            className={`absolute top-0 left-0 right-0 h-1.5 ${
              isSuccess
                ? 'bg-gradient-to-r from-cyan-500 via-emerald-400 to-cyan-500'
                : 'bg-gradient-to-r from-rose-600 via-red-500 to-rose-600 animate-pulse'
            }`}
          />

          {/* Ambient Glow Aura */}
          <div
            className={`absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl pointer-events-none ${
              isSuccess ? 'bg-cyan-500/20' : 'bg-rose-600/30'
            }`}
          />

          {/* Top Status Header */}
          <div className="flex items-center gap-3 mb-4">
            <div
              className={`flex items-center justify-center w-12 h-12 rounded-xl border ${
                isSuccess
                  ? 'bg-emerald-950/80 border-emerald-400 text-emerald-400 glow-cyan'
                  : 'bg-rose-950/80 border-rose-500 text-rose-400 glow-crimson animate-bounce'
              }`}
            >
              {isSuccess ? (
                <CheckCircle2 className="w-7 h-7" />
              ) : (
                <XCircle className="w-7 h-7" />
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`text-xs font-hud font-bold tracking-widest uppercase ${
                    isSuccess ? 'text-cyan-400' : 'text-rose-400'
                  }`}
                >
                  {isSuccess ? 'ПРОТОКОЛ УСПЕШНО СИНХРОНИЗИРОВАН' : 'ОШИБКА КАЛИБРОВКИ // УДАР ВРАГА'}
                </span>
                {!isSuccess && (
                  <span className="text-[10px] bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded font-mono border border-rose-500/30">
                    -{damageTaken}% БРОНИ
                  </span>
                )}
              </div>
              <h3 className="text-xl sm:text-2xl font-heading font-black text-white">
                {isSuccess ? 'СУПЕРСПОСОБНОСТЬ ПРИМЕНЕНА!' : 'КОСТЮМ ПРИНЯЛ КРИТИЧЕСКИЙ УДАР!'}
              </h3>
            </div>
          </div>

          {/* Narrative Action Box */}
          <div
            className={`p-4 rounded-xl border mb-4 ${
              isSuccess
                ? 'bg-cyan-950/40 border-cyan-500/30 text-cyan-100'
                : 'bg-rose-950/40 border-rose-500/40 text-rose-100'
            }`}
          >
            <div className="flex items-start gap-2.5">
              <Zap
                className={`w-5 h-5 shrink-0 mt-0.5 ${
                  isSuccess ? 'text-cyan-400' : 'text-rose-400'
                }`}
              />
              <p className="text-sm sm:text-base font-medium leading-relaxed">
                {isSuccess ? stage.success_action : stage.fail_action}
              </p>
            </div>
          </div>

          {/* Infinity Stone Acquired if Success */}
          {isSuccess && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center justify-between bg-slate-950/80 border border-cyan-500/40 rounded-xl p-3 mb-4"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-lg border"
                  style={{
                    backgroundColor: `${stage.infinity_stone.color}33`,
                    borderColor: stage.infinity_stone.color,
                    boxShadow: `0 0 15px ${stage.infinity_stone.color}`,
                  }}
                >
                  {stage.infinity_stone.iconSymbol}
                </div>
                <div>
                  <span className="text-[10px] font-mono text-cyan-400 uppercase block">
                    ТРОФЕЙ РЕЙДА ПОЛУЧЕН
                  </span>
                  <span className="text-sm font-heading font-bold text-white">
                    {stage.infinity_stone.name}
                  </span>
                </div>
              </div>
              <Sparkles className="w-5 h-5 text-amber-400 animate-spin" />
            </motion.div>
          )}

          {/* EGE 21 Rule Detailed Analysis (Crucial for Learning) */}
          <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 mb-6">
            <div className="flex items-center gap-2 mb-2 text-xs font-hud font-bold text-cyan-400 uppercase">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <span>АНАЛИЗ ПРАВИЛА 21 ЗАДАНИЯ ЕГЭ:</span>
            </div>

            <div className="text-xs sm:text-sm text-slate-300 space-y-2 leading-relaxed font-sans">
              <p className="bg-slate-900/80 p-2.5 rounded border border-slate-800 text-slate-200">
                <strong className="text-cyan-300">
                  Правильный ответ:{' '}
                  {stage.options[stage.correct_option_index]}
                </strong>{' '}
                — {stage.rule_details.rule_name}.
              </p>
              <p>{stage.rule_explanation}</p>
              <p className="text-slate-400 text-xs">
                <strong className="text-slate-300">Разбор остальных предложений: </strong>
                {stage.rule_details.other_sentences_explanation}
              </p>
            </div>
          </div>

          {/* Buttons Footer */}
          <div className="flex items-center justify-end gap-3 pt-2">
            {isSuccess ? (
              <button
                onClick={onNextStage}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-heading font-bold text-sm tracking-wide uppercase transition-all shadow-lg shadow-cyan-500/30 flex items-center justify-center gap-2 cursor-pointer scale-102"
              >
                <span>
                  {isLastStage ? 'ФИНАЛ: СМОТРЕТЬ РЕЗУЛЬТАТЫ' : 'СЛЕДУЮЩАЯ МИССИЯ РЕЙДА'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={onRetry}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-700 hover:from-rose-500 hover:to-red-600 text-white font-heading font-bold text-sm tracking-wide uppercase transition-all shadow-lg shadow-rose-600/30 flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>ПЕРЕГРУППИРОВКА: ПОВТОРИТЬ АТАКУ</span>
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, AlertTriangle, CheckCircle2, Flame, Award, BookOpen } from 'lucide-react';
import { QuestStage } from '../types';
import { BossPortrait } from './BossPortrait';
import { soundManager } from '../utils/sound';

interface BossRaidHeaderProps {
  stages: QuestStage[];
  currentStageIndex: number;
  completedStages: number[];
  onSelectStage?: (index: number) => void;
  onOpenCodex: () => void;
  armor: number;
  threatLevel: number;
}

export const BossRaidHeader: React.FC<BossRaidHeaderProps> = ({
  stages,
  currentStageIndex,
  completedStages,
  onSelectStage,
  onOpenCodex,
  armor,
  threatLevel,
}) => {
  return (
    <header className="relative w-full z-10 flex flex-col items-center pt-2 pb-4 px-2 sm:px-6">
      {/* Top Bar Header with Boss Emblem & System Resources */}
      <div className="w-full max-w-6xl flex flex-wrap items-center justify-between gap-2 border-b border-cyan-500/20 pb-2 mb-3">
        {/* Left Side: Marvel / SHIELD Logo */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-rose-950/50 border border-rose-500/40 text-rose-400 glow-crimson">
            <Shield className="w-5 h-5 text-rose-400" />
            <div className="absolute -bottom-1 text-[8px] font-hud font-bold tracking-widest text-rose-300">
              06
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-hud font-bold tracking-widest text-rose-400 uppercase">
                S.H.I.E.L.D. PROTOCOL
              </span>
              <span className="bg-rose-500/20 text-rose-300 text-[10px] px-1.5 py-0.5 rounded border border-rose-500/30 font-mono">
                LVL. 21 ЕГЭ
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-heading font-black tracking-wider text-white flex items-center gap-2">
              <span>РЕЙД МСТИТЕЛЕЙ: БОСС-ФАЙТ</span>
            </h1>
          </div>
        </div>

        {/* Center/Right: Codex Button & Tactical Indicators */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          {/* Rules Codex Quick Trigger */}
          <button
            onClick={() => {
              soundManager.playHoloClick();
              onOpenCodex();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-cyan-950/60 border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 hover:text-cyan-100 font-hud text-xs sm:text-sm font-bold tracking-wide transition-all shadow-sm hover:shadow-cyan-500/20"
          >
            <BookOpen className="w-4 h-4 text-cyan-400" />
            <span>ПРАВИЛА 21 ЗАДАНИЯ</span>
          </button>

          {/* Energy & Vibranium Tokens (like reference image: 666,666) */}
          <div className="hidden md:flex items-center gap-3 bg-slate-900/80 px-3 py-1 rounded border border-slate-800 text-xs font-mono">
            <div className="flex items-center gap-1 text-amber-400">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>100 БАЛЛОВ</span>
            </div>
            <div className="w-px h-3 bg-slate-700" />
            <div className="flex items-center gap-1 text-cyan-400">
              <Award className="w-3.5 h-3.5" />
              <span>ЭТАП {currentStageIndex + 1}/5</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Boss Raid Carousel Lineup (Based directly on reference UI) */}
      <div className="w-full max-w-6xl relative bg-slate-950/70 border border-cyan-900/40 rounded-xl p-3 sm:p-4 backdrop-blur-md">
        {/* Glow ambient background */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-rose-600/10 blur-3xl pointer-events-none" />

        {/* Section title */}
        <div className="flex items-center justify-between mb-3 px-1">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-rose-500 animate-pulse" />
            <span className="text-xs sm:text-sm font-hud font-bold tracking-wider text-slate-300 uppercase">
              СПИСОК ЦЕЛЕЙ РЕЙДА (АРХИВ ЗЛОДЕЕВ)
            </span>
          </div>
          <div className="text-[11px] font-mono text-cyan-400/80">
            Осталось наград: {5 - completedStages.length}/5
          </div>
        </div>

        {/* 5 Boss Cards Grid */}
        <div className="grid grid-cols-5 gap-2 sm:gap-4 items-end">
          {stages.map((stage, index) => {
            const isActive = index === currentStageIndex;
            const isCompleted = completedStages.includes(index);
            const isLocked = index > currentStageIndex && !isCompleted;

            return (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                onClick={() => {
                  if (onSelectStage && (isCompleted || index <= currentStageIndex)) {
                    soundManager.playHoloClick();
                    onSelectStage(index);
                  }
                }}
                className={`relative flex flex-col items-center group cursor-pointer transition-all ${
                  isLocked ? 'cursor-not-allowed opacity-50' : ''
                }`}
              >
                {/* Stage Badge on Top */}
                <div
                  className={`text-[10px] font-hud font-bold tracking-widest px-1.5 py-0.5 rounded-t border-t border-x transition-colors ${
                    isActive
                      ? 'bg-rose-900/80 text-rose-200 border-rose-500'
                      : isCompleted
                      ? 'bg-emerald-950/60 text-emerald-300 border-emerald-600/40'
                      : 'bg-slate-900/60 text-slate-400 border-slate-700'
                  }`}
                >
                  {isCompleted ? (
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400" />
                      ПОБЕДА
                    </span>
                  ) : (
                    `ЭТАП 0${index + 1}`
                  )}
                </div>

                {/* Boss Card Frame */}
                <BossPortrait
                  avatarId={stage.villain_avatar_id}
                  themeColor={stage.villain_theme}
                  isActive={isActive}
                  isDefeated={isCompleted}
                  size="md"
                />

                {/* Name Label */}
                <div className="mt-1.5 text-center w-full px-1">
                  <div
                    className={`text-[11px] sm:text-xs font-heading font-bold truncate ${
                      isActive
                        ? 'text-cyan-300 font-extrabold'
                        : isCompleted
                        ? 'text-slate-400'
                        : 'text-slate-300'
                    }`}
                  >
                    {stage.villain_name}
                  </div>
                  <div className="text-[9px] font-hud text-slate-400 truncate hidden sm:block uppercase">
                    {stage.punctuation_type}
                  </div>
                </div>

                {/* Glowing Infinity Stone Drop (as in reference image) */}
                <div className="mt-1 flex flex-col items-center">
                  <div
                    className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center text-xs transition-transform ${
                      isCompleted || isActive ? 'scale-110' : 'opacity-40'
                    }`}
                    style={{
                      boxShadow: isCompleted || isActive ? `0 0 12px ${stage.infinity_stone.color}` : 'none',
                      backgroundColor: `${stage.infinity_stone.color}33`,
                      border: `1.5px solid ${stage.infinity_stone.color}`,
                    }}
                    title={stage.infinity_stone.name}
                  >
                    <span>{stage.infinity_stone.iconSymbol}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Sub-strip: Tip description */}
        <div className="mt-3 pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-[11px] text-slate-400 px-1 font-mono">
          <div className="flex items-center gap-1.5">
            <span className="text-cyan-400">⚡ ПРОТОКОЛ:</span>
            <span>За каждый верный анализ пунктуации Мстители захватывают Камень Бесконечности.</span>
          </div>
          <div className="text-rose-400 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3 text-rose-400" />
            <span>Ошибки снижают прочность брони Mark LXXXV</span>
          </div>
        </div>
      </div>
    </header>
  );
};

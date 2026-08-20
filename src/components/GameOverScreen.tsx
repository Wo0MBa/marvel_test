import React from 'react';
import { motion } from 'motion/react';
import { AlertOctagon, RotateCcw, ShieldX, Skull, Zap } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface GameOverScreenProps {
  score: number;
  stageReached: number;
  totalStages: number;
  onRestart: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({
  score,
  stageReached,
  totalStages,
  onRestart,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-3xl mx-auto px-4 py-8 text-center"
    >
      <div className="relative bg-slate-950/90 border-2 border-rose-600 rounded-2xl p-6 sm:p-10 shadow-2xl glow-crimson overflow-hidden">
        {/* Holographic Alert Scanline */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-rose-500 to-transparent animate-pulse" />

        {/* Big Alert Icon */}
        <div className="mx-auto w-20 h-20 rounded-full bg-rose-950/80 border-2 border-rose-500 flex items-center justify-center text-rose-500 mb-5 glow-crimson animate-bounce">
          <ShieldX className="w-10 h-10" />
        </div>

        <div className="text-xs font-hud font-bold text-rose-400 tracking-widest uppercase mb-1">
          // СИСТЕМНЫЙ СБОЙ: КРИТИЧЕСКИЙ УРОН
        </div>
        <h2 className="text-3xl sm:text-4xl font-heading font-black text-white mb-3">
          МИССИЯ ПРОВАЛЕНА: БРОНЯ УНИЧТОЖЕНА
        </h2>

        <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-6 leading-relaxed">
          Энергетический барьер Mark LXXXV полностью истощен. Враг одержал тактическую победу. Перезапустите протоколы J.A.R.V.I.S. и восстановите целостность брони для повторного штурма!
        </p>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto mb-8">
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
            <span className="text-[11px] font-mono text-slate-400 block uppercase">
              ПРОЙДЕНО ЭТАПОВ
            </span>
            <span className="text-2xl font-heading font-bold text-cyan-400">
              {stageReached} / {totalStages}
            </span>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
            <span className="text-[11px] font-mono text-slate-400 block uppercase">
              НАБРАННЫЕ ОЧКИ
            </span>
            <span className="text-2xl font-heading font-bold text-amber-400">
              {score} XP
            </span>
          </div>
        </div>

        {/* Restart Button */}
        <button
          onClick={() => {
            soundManager.playRepulsor();
            onRestart();
          }}
          className="w-full sm:w-auto px-10 py-4 rounded-xl bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 hover:from-rose-500 hover:to-red-600 text-white font-heading font-black text-base tracking-widest uppercase transition-all shadow-xl shadow-rose-600/40 cursor-pointer glitch-hover scale-102 flex items-center justify-center gap-3 mx-auto"
        >
          <RotateCcw className="w-5 h-5" />
          <span>ПЕРЕЗАПУСК СИСТЕМ (РЕСТАРТ)</span>
        </button>
      </div>
    </motion.div>
  );
};

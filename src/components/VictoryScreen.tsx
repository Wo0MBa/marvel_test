import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Sparkles, RotateCcw, Award, CheckCircle2, Shield, Flame } from 'lucide-react';
import { QuestStage } from '../types';
import { soundManager } from '../utils/sound';

interface VictoryScreenProps {
  stages: QuestStage[];
  armor: number;
  score: number;
  mistakesCount: number;
  onRestart: () => void;
}

export const VictoryScreen: React.FC<VictoryScreenProps> = ({
  stages,
  armor,
  score,
  mistakesCount,
  onRestart,
}) => {
  // Calculate final student rank
  const getRank = () => {
    if (mistakesCount === 0) return { title: 'S+ РАНГ: ЖЕЛЕЗНЫЙ ЧЕЛОВЕК / 100 БАЛЛОВ', color: 'text-amber-400', border: 'border-amber-400' };
    if (mistakesCount <= 2) return { title: 'A РАНГ: ДОКТОР СТРЭНДЖ / 90+ БАЛЛОВ', color: 'text-cyan-400', border: 'border-cyan-400' };
    return { title: 'B РАНГ: АГЕНТ Щ.И.Т. / 80+ БАЛЛОВ', color: 'text-emerald-400', border: 'border-emerald-400' };
  };

  const rank = getRank();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-4xl mx-auto px-4 py-6 text-center"
    >
      <div className="relative bg-slate-950/90 border-2 border-cyan-400 rounded-3xl p-6 sm:p-10 shadow-2xl glow-cyan overflow-hidden">
        {/* Holographic Victory Beam */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-cyan-500 via-amber-400 to-cyan-500 animate-pulse" />

        {/* Victory Trophy */}
        <div className="mx-auto w-24 h-24 rounded-full bg-cyan-950/80 border-2 border-cyan-400 flex items-center justify-center text-amber-400 mb-4 glow-gold">
          <Trophy className="w-12 h-12 text-amber-400 animate-pulse" />
        </div>

        <div className="text-xs font-hud font-bold text-cyan-400 tracking-widest uppercase mb-1">
          // ОПЕРАЦИЯ «ФИНАЛ» ЗАВЕРШЕНА
        </div>
        <h2 className="text-3xl sm:text-4xl font-heading font-black text-white mb-2">
          ТАКТИЧЕСКИЙ ТРИУМФ: ВСЕЛЕННАЯ СПАСЕНА!
        </h2>
        <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-6">
          Вы успешно нейтрализовали всех 5 суперзлодеев и безошибочно расшифровали сложнейшие структуры 21 задания ЕГЭ по пунктуации!
        </p>

        {/* Rank Banner */}
        <div className="inline-block bg-slate-900/90 border border-cyan-500/40 px-6 py-2.5 rounded-xl mb-6">
          <div className="text-[10px] font-mono text-slate-400 uppercase">ОЦЕНКА ГОТОВНОСТИ К ЕГЭ</div>
          <div className={`text-base sm:text-lg font-heading font-black ${rank.color}`}>
            {rank.title}
          </div>
        </div>

        {/* 6 Infinity Stones Reliquary */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 sm:p-6 mb-8">
          <div className="text-xs font-hud font-bold text-slate-400 uppercase mb-4 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>СОБРАННЫЕ КАМНИ БЕСКОНЕЧНОСТИ (5/5 МИССИЙ):</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {stages.map((st) => (
              <div
                key={st.id}
                className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 flex flex-col items-center gap-1.5 transition-transform hover:scale-105"
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                  style={{
                    backgroundColor: `${st.infinity_stone.color}33`,
                    border: `2px solid ${st.infinity_stone.color}`,
                    boxShadow: `0 0 15px ${st.infinity_stone.color}`,
                  }}
                >
                  {st.infinity_stone.iconSymbol}
                </div>
                <span className="text-[11px] font-heading font-bold text-white text-center">
                  {st.infinity_stone.name}
                </span>
                <span className="text-[9px] font-hud text-slate-400 uppercase">
                  {st.punctuation_type}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Metrics */}
        <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto mb-8">
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">ОСТАТОК БРОНИ</span>
            <span className="text-xl font-heading font-bold text-emerald-400">{armor}%</span>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">ОШИБОК</span>
            <span className="text-xl font-heading font-bold text-rose-400">{mistakesCount}</span>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">ИТОГОВЫЙ СЧЕТ</span>
            <span className="text-xl font-heading font-bold text-amber-400">{score} XP</span>
          </div>
        </div>

        {/* Replay Button */}
        <button
          onClick={() => {
            soundManager.playRepulsor();
            onRestart();
          }}
          className="px-10 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-blue-500 text-white font-heading font-black text-base tracking-widest uppercase transition-all shadow-xl shadow-cyan-500/40 cursor-pointer scale-102 flex items-center justify-center gap-3 mx-auto"
        >
          <RotateCcw className="w-5 h-5" />
          <span>ПРОЙТИ РЕЙД ЗАНОВО</span>
        </button>
      </div>
    </motion.div>
  );
};

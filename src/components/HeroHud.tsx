import React from 'react';
import { motion } from 'motion/react';
import { Shield, Activity, Volume2, VolumeX, AlertOctagon, Zap, Heart, Radio } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface HeroHudProps {
  armor: number; // 0 to 100
  threatLevel: number; // 0 to 100
  stageNumber: number;
  totalStages: number;
  isMuted: boolean;
  onToggleMute: () => void;
  villainName: string;
}

export const HeroHud: React.FC<HeroHudProps> = ({
  armor,
  threatLevel,
  stageNumber,
  totalStages,
  isMuted,
  onToggleMute,
  villainName,
}) => {
  // Armor health color coding
  const getArmorColor = () => {
    if (armor > 60) return { bar: 'bg-cyan-500', text: 'text-cyan-400', border: 'border-cyan-500/40' };
    if (armor > 30) return { bar: 'bg-amber-500', text: 'text-amber-400', border: 'border-amber-500/40' };
    return { bar: 'bg-rose-600 animate-pulse', text: 'text-rose-400', border: 'border-rose-500/80' };
  };

  const armorStyle = getArmorColor();

  return (
    <div className="w-full max-w-6xl mx-auto px-2 sm:px-6 mb-3">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Left: Armor Integrity Gauge (ХП) */}
        <div className="relative bg-slate-900/60 backdrop-blur-md border border-cyan-500/30 rounded-lg p-3 overflow-hidden">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2">
              <div className="relative flex items-center justify-center w-7 h-7 rounded-full bg-cyan-950/80 border border-cyan-400/50">
                <Heart className={`w-4 h-4 ${armorStyle.text}`} />
                {armor <= 30 && (
                  <div className="absolute inset-0 rounded-full border border-rose-500 animate-ping opacity-75" />
                )}
              </div>
              <div>
                <span className="text-[11px] font-hud font-bold tracking-widest text-slate-400 uppercase block">
                  ЦЕЛОСТНОСТЬ БРОНИ
                </span>
                <span className="text-xs font-mono font-bold text-slate-200">
                  MARK LXXXV НАНО-ЭКЗОСКЕЛЕТ
                </span>
              </div>
            </div>
            <div className={`text-xl font-heading font-black ${armorStyle.text}`}>
              {armor}%
            </div>
          </div>

          {/* Segmented Armor HP Bar */}
          <div className="w-full bg-slate-950 h-3 rounded-sm p-0.5 border border-slate-800 flex gap-0.5">
            {Array.from({ length: 10 }).map((_, i) => {
              const segmentPercent = (i + 1) * 10;
              const isFilled = armor >= segmentPercent;
              return (
                <div
                  key={i}
                  className={`flex-1 h-full rounded-xs transition-all duration-500 ${
                    isFilled ? armorStyle.bar : 'bg-slate-900/50'
                  }`}
                />
              );
            })}
          </div>

          {armor <= 30 && (
            <div className="mt-1 flex items-center gap-1 text-[10px] text-rose-400 font-mono animate-pulse">
              <AlertOctagon className="w-3 h-3 text-rose-400" />
              <span>КРИТИЧЕСКИЙ УРОВЕНЬ: БРОНЯ ПОВРЕЖДЕНА!</span>
            </div>
          )}
        </div>

        {/* Center: Threat Level / DEFCON Status */}
        <div className="relative bg-slate-900/60 backdrop-blur-md border border-rose-500/30 rounded-lg p-3 overflow-hidden">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2">
              <div className="relative flex items-center justify-center w-7 h-7 rounded-full bg-rose-950/80 border border-rose-400/50">
                <Activity className="w-4 h-4 text-rose-400 animate-pulse" />
              </div>
              <div>
                <span className="text-[11px] font-hud font-bold tracking-widest text-slate-400 uppercase block">
                  УРОВЕНЬ УГРОЗЫ (DEFCON)
                </span>
                <span className="text-xs font-mono font-bold text-rose-300">
                  ПРОТИВНИК: {villainName}
                </span>
              </div>
            </div>
            <div className="text-xl font-heading font-black text-rose-400">
              {threatLevel}%
            </div>
          </div>

          {/* Threat Meter Bar */}
          <div className="w-full bg-slate-950 h-3 rounded-sm p-0.5 border border-slate-800 flex gap-0.5">
            {Array.from({ length: 10 }).map((_, i) => {
              const segmentPercent = (i + 1) * 10;
              const isFilled = threatLevel >= segmentPercent;
              return (
                <div
                  key={i}
                  className={`flex-1 h-full rounded-xs transition-all duration-500 ${
                    isFilled ? 'bg-rose-500' : 'bg-slate-900/50'
                  }`}
                />
              );
            })}
          </div>

          <div className="mt-1 flex items-center justify-between text-[10px] text-slate-400 font-mono">
            <span>ФАЗА БОЯ {stageNumber}/{totalStages}</span>
            <span className="text-rose-400">РЕЖИМ: МАКСИМАЛЬНЫЙ БОЕВОЙ</span>
          </div>
        </div>

        {/* Right: J.A.R.V.I.S. Core Diagnostics & Audio Control */}
        <div className="relative bg-slate-900/60 backdrop-blur-md border border-cyan-500/30 rounded-lg p-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-9 h-9 rounded-full bg-cyan-950 border-2 border-cyan-400 glow-cyan">
              <Zap className="w-4 h-4 text-cyan-300 animate-pulse" />
              <div className="absolute inset-0 rounded-full border border-cyan-400/30 animate-spin" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <Radio className="w-3 h-3 text-cyan-400 animate-pulse" />
                <span className="text-xs font-hud font-bold text-cyan-300 tracking-wider">
                  ОС J.A.R.V.I.S. ОНЛАЙН
                </span>
              </div>
              <span className="text-[10px] font-mono text-slate-400">
                Синтаксический модуль ЕГЭ v21.4
              </span>
            </div>
          </div>

          {/* Sound Toggle */}
          <button
            onClick={() => {
              soundManager.playHoloClick();
              onToggleMute();
            }}
            title={isMuted ? 'Включить звук' : 'Выключить звук'}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-rose-400" />
            ) : (
              <Volume2 className="w-4 h-4 text-cyan-400" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, BookOpen, Search, Shield, ChevronRight, Check, AlertCircle } from 'lucide-react';
import { rulesCodex } from '../data/rulesCodex';
import { soundManager } from '../utils/sound';

interface RuleCodexModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RuleCodexModal: React.FC<RuleCodexModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'тире' | 'двоеточие' | 'запятая'>('тире');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const currentCategory = rulesCodex.find((c) => c.sign === activeTab);
  const filteredRules = currentCategory?.rules.filter(
    (r) =>
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.example.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-slate-900 border border-cyan-500/40 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header with Title & Close button */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-cyan-500/20 bg-slate-950/80">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyan-950/80 border border-cyan-500/40 text-cyan-400">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block">
                  БАЗА ДАННЫХ J.A.R.V.I.S. // СПРАВОЧНИК
                </span>
                <h3 className="text-lg sm:text-xl font-heading font-black text-white">
                  ПРАВИЛА 21 ЗАДАНИЯ ЕГЭ (ПУНКТУАЦИЯ)
                </h3>
              </div>
            </div>

            <button
              onClick={() => {
                soundManager.playHoloClick();
                onClose();
              }}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Tabs (Тире, Двоеточие, Запятая) & Search */}
          <div className="px-5 py-3 bg-slate-950/50 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {(['тире', 'двоеточие', 'запятая'] as const).map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => {
                      soundManager.playHoloClick();
                      setActiveTab(tab);
                    }}
                    className={`px-4 py-2 rounded-lg font-hud font-bold text-xs sm:text-sm uppercase tracking-wider transition-all ${
                      isActive
                        ? 'bg-cyan-600/30 text-cyan-300 border border-cyan-400 glow-cyan'
                        : 'bg-slate-900/60 text-slate-400 border border-slate-800 hover:bg-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {tab === 'тире' && '— ТИРЕ'}
                    {tab === 'двоеточие' && ': ДВОЕТОЧИЕ'}
                    {tab === 'запятая' && ', ЗАПЯТАЯ'}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск по правилу..."
                className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-sans"
              />
            </div>
          </div>

          {/* Rules Content List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 font-sans">
            {filteredRules && filteredRules.length > 0 ? (
              filteredRules.map((rule, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 hover:border-cyan-500/40 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="flex items-center justify-center w-6 h-6 rounded bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold">
                        {idx + 1}
                      </span>
                      <h4 className="text-base font-heading font-bold text-white tracking-wide">
                        {rule.name}
                      </h4>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 mb-3 leading-relaxed">
                    {rule.description}
                  </p>

                  {/* Scheme Box */}
                  <div className="bg-slate-900/90 border border-cyan-500/20 rounded-lg p-2.5 mb-2.5 font-mono text-xs text-cyan-300">
                    <span className="text-slate-500 mr-2 uppercase">// СХЕМА:</span>
                    <span>{rule.scheme}</span>
                  </div>

                  {/* Example Box */}
                  <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200">
                    <span className="text-emerald-400 font-bold mr-2 uppercase">// ПРИМЕР:</span>
                    <span>{rule.example}</span>
                  </div>

                  {/* Warning Box */}
                  {rule.warning && (
                    <div className="mt-2.5 flex items-center gap-2 text-xs text-amber-400 bg-amber-950/30 border border-amber-500/30 rounded-lg p-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{rule.warning}</span>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-slate-400">
                По вашему запросу правил не найдено.
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-5 py-3 bg-slate-950/90 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
            <span>Справочник актуализирован по кодификатору ФИПИ ЕГЭ</span>
            <button
              onClick={() => {
                soundManager.playHoloClick();
                onClose();
              }}
              className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
            >
              Закрыть справочник
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

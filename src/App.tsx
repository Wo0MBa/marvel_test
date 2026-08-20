/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { questStages } from './data/questStages';
import { CosmicBackground } from './components/CosmicBackground';
import { BossRaidHeader } from './components/BossRaidHeader';
import { HeroHud } from './components/HeroHud';
import { QuestCard } from './components/QuestCard';
import { ActionFeedbackModal } from './components/ActionFeedbackModal';
import { RuleCodexModal } from './components/RuleCodexModal';
import { GameOverScreen } from './components/GameOverScreen';
import { VictoryScreen } from './components/VictoryScreen';
import { soundManager } from './utils/sound';

export default function App() {
  const [currentStageIndex, setCurrentStageIndex] = useState<number>(0);
  const [completedStages, setCompletedStages] = useState<number[]>([]);
  const [armor, setArmor] = useState<number>(100);
  const [score, setScore] = useState<number>(0);
  const [mistakesCount, setMistakesCount] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Modals & Screens
  const [isFeedbackOpen, setIsFeedbackOpen] = useState<boolean>(false);
  const [lastAnswerSuccess, setLastAnswerSuccess] = useState<boolean>(false);
  const [isCodexOpen, setIsCodexOpen] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [isVictory, setIsVictory] = useState<boolean>(false);

  const currentStage = questStages[currentStageIndex];

  // Sound toggle
  const handleToggleMute = () => {
    soundManager.isMuted = !isMuted;
    setIsMuted(!isMuted);
  };

  // Submit Answer Logic
  const handleSubmitAnswer = () => {
    if (selectedOption === null || isSubmitting) return;

    setIsSubmitting(true);
    const isCorrect = selectedOption === currentStage.correct_option_index;

    if (isCorrect) {
      soundManager.playRepulsor();
      setTimeout(() => soundManager.playSuccess(), 250);
      setLastAnswerSuccess(true);
      setScore((prev) => prev + 200);

      if (!completedStages.includes(currentStageIndex)) {
        setCompletedStages((prev) => [...prev, currentStageIndex]);
      }
    } else {
      soundManager.playDamage();
      setLastAnswerSuccess(false);
      setMistakesCount((prev) => prev + 1);
      const newArmor = Math.max(0, armor - 25);
      setArmor(newArmor);

      if (newArmor <= 0) {
        setTimeout(() => {
          soundManager.playGameOver();
          setIsFeedbackOpen(false);
          setIsGameOver(true);
        }, 1200);
      }
    }

    setIsFeedbackOpen(true);
    setIsSubmitting(false);
  };

  // Progress to next mission
  const handleNextStage = () => {
    setIsFeedbackOpen(false);
    setSelectedOption(null);

    if (currentStageIndex + 1 < questStages.length) {
      setCurrentStageIndex((prev) => prev + 1);
    } else {
      // Victory
      soundManager.playVictory();
      setIsVictory(true);
    }
  };

  // Retry current mission after wrong answer
  const handleRetryStage = () => {
    setIsFeedbackOpen(false);
    setSelectedOption(null);
  };

  // Restart whole game
  const handleRestartGame = () => {
    setCurrentStageIndex(0);
    setCompletedStages([]);
    setArmor(100);
    setScore(0);
    setMistakesCount(0);
    setSelectedOption(null);
    setIsGameOver(false);
    setIsVictory(false);
    setIsFeedbackOpen(false);
    soundManager.playRepulsor();
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Dynamic Cosmic Background with Safe Canvas Fallback */}
      <CosmicBackground
        threatLevel={currentStage?.threat_level || 50}
        themeColor={currentStage?.villain_theme || 'cyan'}
      />

      {/* Main Container */}
      <div className="relative z-10 flex-1 flex flex-col justify-between py-2 sm:py-4">
        {/* Boss Raid Header Carousel (Marvel Future Revolution inspired) */}
        <BossRaidHeader
          stages={questStages}
          currentStageIndex={currentStageIndex}
          completedStages={completedStages}
          onSelectStage={(idx) => {
            if (!isGameOver && !isVictory) {
              setCurrentStageIndex(idx);
              setSelectedOption(null);
            }
          }}
          onOpenCodex={() => setIsCodexOpen(true)}
          armor={armor}
          threatLevel={currentStage.threat_level}
        />

        {/* Tactical HUD (Armor & Threat meter) */}
        {!isGameOver && !isVictory && (
          <HeroHud
            armor={armor}
            threatLevel={currentStage.threat_level}
            stageNumber={currentStageIndex + 1}
            totalStages={questStages.length}
            isMuted={isMuted}
            onToggleMute={handleToggleMute}
            villainName={currentStage.villain_name}
          />
        )}

        {/* Main Content Area: Active Mission or Game Over / Victory */}
        <main className="flex-1 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {isGameOver ? (
              <GameOverScreen
                key="game-over"
                score={score}
                stageReached={completedStages.length}
                totalStages={questStages.length}
                onRestart={handleRestartGame}
              />
            ) : isVictory ? (
              <VictoryScreen
                key="victory"
                stages={questStages}
                armor={armor}
                score={score}
                mistakesCount={mistakesCount}
                onRestart={handleRestartGame}
              />
            ) : (
              <QuestCard
                key={currentStage.id}
                stage={currentStage}
                selectedOption={selectedOption}
                onSelectOption={setSelectedOption}
                onSubmitAnswer={handleSubmitAnswer}
                isSubmitting={isSubmitting}
              />
            )}
          </AnimatePresence>
        </main>

        {/* Footer Bar */}
        <footer className="w-full max-w-6xl mx-auto px-4 py-3 text-center text-xs text-slate-500 border-t border-slate-900 font-mono flex flex-wrap items-center justify-between gap-2">
          <span>// MARVEL AVENGERS S.H.I.E.L.D. TACTICAL TERMINAL</span>
          <span className="text-cyan-400">ПОДГОТОВКА К 21 ЗАДАНИЮ ЕГЭ ПО РУССКОМУ ЯЗЫКУ</span>
          <span>ОС MARK LXXXV // ОНЛАЙН</span>
        </footer>
      </div>

      {/* Battle Feedback Cinematic Modal (Superpower attack or damage taken + Rule explanation) */}
      <ActionFeedbackModal
        isOpen={isFeedbackOpen}
        isSuccess={lastAnswerSuccess}
        stage={currentStage}
        onNextStage={handleNextStage}
        onRetry={handleRetryStage}
        isLastStage={currentStageIndex === questStages.length - 1}
        damageTaken={25}
      />

      {/* J.A.R.V.I.S. Task 21 Rules Codex Modal */}
      <RuleCodexModal
        isOpen={isCodexOpen}
        onClose={() => setIsCodexOpen(false)}
      />
    </div>
  );
}

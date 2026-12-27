/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { BankView } from './components/BankView';
import { GeneratorView } from './components/GeneratorView';
import { HeaderBar } from './components/HeaderBar';
import { HistoryView } from './components/HistoryView';
import { QuizView } from './components/QuizView';
import { RelaxRocketGame } from './components/RelaxRocketGame';
import { ResultsView } from './components/ResultsView';
import { ALL_QUESTIONS } from './data/questions';
import { TOPICS } from './data/topics';
import type {
  ActiveQuizQuestion,
  AppView,
  QuestionAnswerState,
  QuizConfig,
  SavedQuizResult,
  StoredProgress,
  TopicId,
} from './types/quiz';
import {
  buildQuizResult,
  evaluateAnswer,
  generateQuiz,
} from './utils/quizEngine';
import {
  clearProgress,
  loadProgress,
  saveProgress,
} from './utils/storage';

const INITIAL_CONFIG: QuizConfig = {
  selectedTopics: TOPICS.map((t) => t.id),
  questionCount: 20,
  filterMode: 'all',
  shuffleOptions: true,
};

export default function App() {
  const [view, setView] = useState<AppView>('generator');
  const [config, setConfig] = useState<QuizConfig>(INITIAL_CONFIG);
  const [progress, setProgress] = useState<StoredProgress>(() => loadProgress());
  const [showRocketGame, setShowRocketGame] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('game') === '1';
  });

  // Active quiz session state
  const [sessionQuestions, setSessionQuestions] = useState<ActiveQuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, QuestionAnswerState>>({});
  const [startedAt, setStartedAt] = useState<number>(Date.now());
  const [lastResult, setLastResult] = useState<SavedQuizResult | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const launchQuiz = useCallback(
    (overrideConfig?: QuizConfig, overrideMissed?: string[]) => {
      const cfg = overrideConfig ?? config;
      const generated = generateQuiz(
        ALL_QUESTIONS,
        cfg,
        overrideMissed ?? progress.missedIds,
      );
      if (generated.length === 0) return;

      setSessionQuestions(generated);
      setCurrentIndex(0);
      setAnswers({});
      setStartedAt(Date.now());
      setLastResult(null);
      setView('quiz');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [config, progress.missedIds],
  );

  const handleStartSingleTopic = useCallback(
    (topicId: TopicId) => {
      const nextCfg: QuizConfig = {
        ...config,
        selectedTopics: [topicId],
        filterMode: 'all',
        questionCount: 20,
      };
      setConfig(nextCfg);
      launchQuiz(nextCfg);
    },
    [config, launchQuiz],
  );

  const handleSelectOption = useCallback(
    (questionId: string, displayIndex: number) => {
      const question = sessionQuestions.find((q) => q.id === questionId);
      if (!question) return;

      setAnswers((prev) => {
        const existing = prev[questionId];
        if (existing?.submitted) return prev;

        const isMulti = question.displayCorrectIndices.length > 1;
        const currentSelected = existing?.selectedIndices ?? [];
        let nextSelected: number[];

        if (isMulti) {
          nextSelected = currentSelected.includes(displayIndex)
            ? currentSelected.filter((i) => i !== displayIndex)
            : [...currentSelected, displayIndex];
        } else {
          nextSelected = [displayIndex];
        }

        return {
          ...prev,
          [questionId]: {
            selectedIndices: nextSelected,
            submitted: false,
            isCorrect: false,
            isPartial: false,
          },
        };
      });
    },
    [sessionQuestions],
  );

  const handleSubmitAnswer = useCallback(
    (questionId: string) => {
      const question = sessionQuestions.find((q) => q.id === questionId);
      if (!question) return;

      setAnswers((prev) => {
        const existing = prev[questionId];
        if (!existing || existing.submitted || existing.selectedIndices.length === 0) {
          return prev;
        }
        const { isCorrect, isPartial } = evaluateAnswer(
          existing.selectedIndices,
          question.displayCorrectIndices,
        );

        // Update persisted mastery & missed pool
        setProgress((prevProg) => {
          const nextAnswered = {
            ...prevProg.answeredIds,
            [questionId]: isCorrect,
          };
          const missedSet = new Set(prevProg.missedIds);
          if (isCorrect) missedSet.delete(questionId);
          else missedSet.add(questionId);
          return {
            ...prevProg,
            answeredIds: nextAnswered,
            missedIds: Array.from(missedSet),
          };
        });

        return {
          ...prev,
          [questionId]: {
            ...existing,
            submitted: true,
            isCorrect,
            isPartial,
          },
        };
      });
    },
    [sessionQuestions],
  );

  const handleFinishQuiz = useCallback(() => {
    const durationSec = Math.round((Date.now() - startedAt) / 1000);
    const result = buildQuizResult(sessionQuestions, answers, durationSec);
    setLastResult(result);
    setProgress((prev) => ({
      ...prev,
      history: [result, ...prev.history].slice(0, 40),
    }));
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [answers, sessionQuestions, startedAt]);

  const handleRetryMissed = useCallback(() => {
    if (!lastResult || lastResult.missedQuestionIds.length === 0) return;
    const retryCfg: QuizConfig = {
      selectedTopics: TOPICS.map((t) => t.id),
      questionCount: lastResult.missedQuestionIds.length,
      filterMode: 'missed',
      shuffleOptions: true,
    };
    launchQuiz(retryCfg, lastResult.missedQuestionIds);
  }, [lastResult, launchQuiz]);

  const handleResetProgress = useCallback(() => {
    setProgress(clearProgress());
  }, []);

  const handleUpdateRocketBest = useCallback((stars: number) => {
    setProgress((prev) =>
      stars > prev.rocketBestStars ? { ...prev, rocketBestStars: stars } : prev,
    );
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#fffafc] text-[#2b151b]">
      <HeaderBar
        activeView={view}
        onNavigate={(next) => {
          setView(next);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenRocketGame={() => setShowRocketGame(true)}
      />

      <div className="flex-1">
        {view === 'generator' && (
          <GeneratorView
            allQuestions={ALL_QUESTIONS}
            config={config}
            progress={progress}
            onChangeConfig={setConfig}
            onStartQuiz={() => launchQuiz()}
            onStartSingleTopic={handleStartSingleTopic}
          />
        )}

        {view === 'quiz' && (
          <QuizView
            questions={sessionQuestions}
            currentIndex={currentIndex}
            answers={answers}
            onSelectOption={handleSelectOption}
            onSubmitAnswer={handleSubmitAnswer}
            onGoToIndex={(idx) => {
              setCurrentIndex(idx);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onFinishQuiz={handleFinishQuiz}
            onExitQuiz={() => setView('generator')}
            onOpenRocketGame={() => setShowRocketGame(true)}
          />
        )}

        {view === 'results' && lastResult && (
          <ResultsView
            result={lastResult}
            questions={sessionQuestions}
            answers={answers}
            onRetryMissed={handleRetryMissed}
            onNewQuiz={() => setView('generator')}
            onOpenRocketGame={() => setShowRocketGame(true)}
          />
        )}

        {view === 'bank' && <BankView allQuestions={ALL_QUESTIONS} />}

        {view === 'history' && (
          <HistoryView
            progress={progress}
            onResetProgress={handleResetProgress}
          />
        )}
      </div>

      <footer className="mt-12 border-t border-[#ffe4ec] bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-xs text-[#6c4652] sm:px-6">
          <span>KardioSestra · Kardiologie pro sestry (350 otázek v 5 okruzích)</span>
          <span>Postup se ukládá v prohlížeči</span>
        </div>
      </footer>

      {showRocketGame && (
        <RelaxRocketGame
          bestStars={progress.rocketBestStars}
          onUpdateBest={handleUpdateRocketBest}
          onClose={() => setShowRocketGame(false)}
        />
      )}
    </div>
  );
}

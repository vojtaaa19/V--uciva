/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { BankView } from './components/BankView';
import { GeneratorView } from './components/GeneratorView';
import { HeaderBar } from './components/HeaderBar';
import { HistoryView } from './components/HistoryView';
import { QuizView } from './components/QuizView';
import { RelaxRocketGame } from './components/RelaxRocketGame';
import { ResultsView } from './components/ResultsView';
import { QUESTIONS_BY_SUBJECT } from './data/questions';
import {
  SUBJECT_MAP,
  TOPICS_BY_SUBJECT,
  TOPIC_MAP,
} from './data/topics';
import type {
  ActiveQuizQuestion,
  AppView,
  QuestionAnswerState,
  QuizConfig,
  SavedQuizResult,
  StoredProgress,
  SubjectId,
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

const SUBJECT_STORAGE_KEY = 'prosestricky_subject_v1';
const THEME_STORAGE_KEY = 'prosestricky_theme_v1';

type ThemeMode = 'light' | 'dark';

function loadInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === 'dark' || raw === 'light') return raw;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function loadInitialSubject(): SubjectId {
  if (typeof window === 'undefined') return 'kardiologie';
  try {
    const raw = window.localStorage.getItem(SUBJECT_STORAGE_KEY);
    if (
      raw === 'kardiologie' ||
      raw === 'pediatrie' ||
      raw === 'primarni_pece' ||
      raw === 'vychova_ke_zdravi'
    ) {
      return raw;
    }
  } catch {
    // ignore storage errors
  }
  return 'kardiologie';
}

function createDefaultConfig(subjectId: SubjectId): QuizConfig {
  return {
    selectedTopics: TOPICS_BY_SUBJECT[subjectId].map((t) => t.id),
    questionCount: 20,
    filterMode: 'all',
    shuffleOptions: true,
  };
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => loadInitialTheme());
  const [activeSubject, setActiveSubject] = useState<SubjectId>(() =>
    loadInitialSubject(),
  );
  const [view, setView] = useState<AppView>('generator');
  const [config, setConfig] = useState<QuizConfig>(() =>
    createDefaultConfig(loadInitialSubject()),
  );
  const [progress, setProgress] = useState<StoredProgress>(() => loadProgress());
  const [showRocketGame, setShowRocketGame] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('game') === '1';
  });

  // Active quiz session state
  const [sessionSubject, setSessionSubject] = useState<SubjectId>(activeSubject);
  const [sessionQuestions, setSessionQuestions] = useState<ActiveQuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, QuestionAnswerState>>({});
  const [startedAt, setStartedAt] = useState<number>(Date.now());
  const [lastResult, setLastResult] = useState<SavedQuizResult | null>(null);

  const currentSubjectMeta = SUBJECT_MAP[activeSubject];
  const currentTopics = TOPICS_BY_SUBJECT[activeSubject];
  const currentQuestions = QUESTIONS_BY_SUBJECT[activeSubject];

  const questionCounts = useMemo<Record<SubjectId, number>>(
    () => ({
      kardiologie: QUESTIONS_BY_SUBJECT.kardiologie.length,
      pediatrie: QUESTIONS_BY_SUBJECT.pediatrie.length,
      primarni_pece: QUESTIONS_BY_SUBJECT.primarni_pece.length,
      vychova_ke_zdravi: QUESTIONS_BY_SUBJECT.vychova_ke_zdravi.length,
    }),
    [],
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SUBJECT_STORAGE_KEY, activeSubject);
    } catch {
      // ignore storage errors
    }
  }, [activeSubject]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleSelectSubject = useCallback((nextSubject: SubjectId) => {
    setActiveSubject(nextSubject);
    setConfig(createDefaultConfig(nextSubject));
    setView((prev) => {
      if (SUBJECT_MAP[nextSubject].comingSoon) return 'generator';
      return prev === 'bank' ? 'bank' : 'generator';
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const launchQuiz = useCallback(
    (
      overrideConfig?: QuizConfig,
      overrideMissed?: string[],
      overrideSubject?: SubjectId,
    ) => {
      const targetSubject = overrideSubject ?? activeSubject;
      const targetQuestions = QUESTIONS_BY_SUBJECT[targetSubject];
      const cfg = overrideConfig ?? config;
      const generated = generateQuiz(
        targetQuestions,
        cfg,
        overrideMissed ?? progress.missedIds,
      );
      if (generated.length === 0) return;

      setSessionSubject(targetSubject);
      setSessionQuestions(generated);
      setCurrentIndex(0);
      setAnswers({});
      setStartedAt(Date.now());
      setLastResult(null);
      setView('quiz');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeSubject, config, progress.missedIds],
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
      launchQuiz(nextCfg, undefined, activeSubject);
    },
    [activeSubject, config, launchQuiz],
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
    const result = buildQuizResult(
      sessionQuestions,
      answers,
      durationSec,
      sessionSubject,
    );
    setLastResult(result);
    setProgress((prev) => ({
      ...prev,
      history: [result, ...prev.history].slice(0, 40),
    }));
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [answers, sessionQuestions, sessionSubject, startedAt]);

  const handleRetryMissed = useCallback(() => {
    if (!lastResult || lastResult.missedQuestionIds.length === 0) return;
    const retrySubject =
      lastResult.subject ??
      TOPIC_MAP[lastResult.topics[0]]?.subject ??
      activeSubject;
    const retryCfg: QuizConfig = {
      selectedTopics: TOPICS_BY_SUBJECT[retrySubject].map((t) => t.id),
      questionCount: lastResult.missedQuestionIds.length,
      filterMode: 'missed',
      shuffleOptions: true,
    };
    setActiveSubject(retrySubject);
    launchQuiz(retryCfg, lastResult.missedQuestionIds, retrySubject);
  }, [activeSubject, lastResult, launchQuiz]);

  const handleResetProgress = useCallback(() => {
    setProgress(clearProgress());
  }, []);

  const handleUpdateRocketBest = useCallback((stars: number) => {
    setProgress((prev) =>
      stars > prev.rocketBestStars ? { ...prev, rocketBestStars: stars } : prev,
    );
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#fffafc] text-[#2b151b] transition-colors duration-200 dark:bg-[#140e13] dark:text-[#f7ebf0]">
      <HeaderBar
        activeView={view}
        activeSubject={activeSubject}
        questionCounts={questionCounts}
        isDark={theme === 'dark'}
        onToggleTheme={handleToggleTheme}
        onSelectSubject={handleSelectSubject}
        onNavigate={(next) => {
          setView(next);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenRocketGame={() => setShowRocketGame(true)}
      />

      <div className="flex-1">
        {view === 'generator' && (
          <GeneratorView
            subject={currentSubjectMeta}
            topics={currentTopics}
            allQuestions={currentQuestions}
            config={config}
            progress={progress}
            onChangeConfig={setConfig}
            onStartQuiz={() => launchQuiz()}
            onStartSingleTopic={handleStartSingleTopic}
            onSelectSubject={handleSelectSubject}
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

        {view === 'bank' && (
          <BankView
            subject={currentSubjectMeta}
            topics={currentTopics}
            allQuestions={currentQuestions}
            onSelectSubject={handleSelectSubject}
          />
        )}

        {view === 'history' && (
          <HistoryView
            progress={progress}
            onResetProgress={handleResetProgress}
          />
        )}
      </div>

      <footer className="mt-12 border-t border-[#ffe4ec] bg-white py-6 transition-colors duration-200 dark:border-[#34222f] dark:bg-[#1e151c]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-xs text-[#6c4652] dark:text-[#cbb3be] sm:px-6">
          <span>
            Pro Sestřičky · Pro sestry · Kardiologie ({questionCounts.kardiologie} ot.),
            Pediatrie ({questionCounts.pediatrie} ot.), Primární péče ({questionCounts.primarni_pece} ot.)
            a Výchova ke zdraví ({questionCounts.vychova_ke_zdravi} ot.)
          </span>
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

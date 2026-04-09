"use client";

import { useState, useEffect, useCallback } from "react";

interface ProgressState {
  completedSteps: string[];
  currentStep: string;
}

const STORAGE_KEY = "shipme-progress";
const DEFAULT_FIRST_STEP = "what-is-claude-code";

function readStorage(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        completedSteps: Array.isArray(parsed.completedSteps)
          ? parsed.completedSteps
          : [],
        currentStep: parsed.currentStep || DEFAULT_FIRST_STEP,
      };
    }
  } catch {
    // ignore
  }
  return { completedSteps: [], currentStep: DEFAULT_FIRST_STEP };
}

function writeStorage(state: ProgressState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function useProgress() {
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState(DEFAULT_FIRST_STEP);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const state = readStorage();
    setCompletedSteps(state.completedSteps);
    setCurrentStep(state.currentStep);
    setIsLoaded(true);
  }, []);

  const persist = useCallback(
    (completed: string[], current: string) => {
      writeStorage({ completedSteps: completed, currentStep: current });
    },
    []
  );

  const markComplete = useCallback(
    (stepId: string) => {
      setCompletedSteps((prev) => {
        if (prev.includes(stepId)) return prev;
        const next = [...prev, stepId];
        persist(next, currentStep);
        return next;
      });
    },
    [currentStep, persist]
  );

  const goToStep = useCallback(
    (stepId: string) => {
      setCurrentStep(stepId);
      persist(completedSteps, stepId);
    },
    [completedSteps, persist]
  );

  const resetProgress = useCallback(() => {
    setCompletedSteps([]);
    setCurrentStep(DEFAULT_FIRST_STEP);
    writeStorage({ completedSteps: [], currentStep: DEFAULT_FIRST_STEP });
  }, []);

  const isStepComplete = useCallback(
    (stepId: string) => completedSteps.includes(stepId),
    [completedSteps]
  );

  return {
    completedSteps,
    currentStep,
    isLoaded,
    markComplete,
    goToStep,
    resetProgress,
    isStepComplete,
  };
}

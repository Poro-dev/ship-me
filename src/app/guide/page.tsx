"use client";

import { useMemo } from "react";
import Header from "@/components/Header";
import StepperSidebar from "@/components/StepperSidebar";
import StepCard from "@/components/StepCard";
import StepNavigation from "@/components/StepNavigation";
import CompletionScreen from "@/components/CompletionScreen";
import CheatSheet from "@/components/CheatSheet";
import { useProgress } from "@/hooks/useProgress";
import { useLocale } from "@/hooks/useLocale";
import { stepsEn } from "@/data/steps.en";
import { stepsEs } from "@/data/steps.es";

export default function GuidePage() {
  const { locale, setLocale } = useLocale();
  const {
    completedSteps,
    currentStep,
    isLoaded,
    markComplete,
    goToStep,
    resetProgress,
    isStepComplete,
  } = useProgress();

  const steps = useMemo(
    () => (locale === "es" ? stepsEs : stepsEn),
    [locale]
  );

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep);
  const activeStep = steps[currentStepIndex] ?? steps[0];
  const allComplete = completedSteps.length === steps.length;

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      goToStep(steps[currentStepIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (currentStepIndex < steps.length - 1) {
      goToStep(steps[currentStepIndex + 1].id);
    }
  };

  const handleMarkComplete = () => {
    markComplete(activeStep.id);
    if (currentStepIndex < steps.length - 1) {
      const nextStep = steps[currentStepIndex + 1];
      if (!isStepComplete(nextStep.id)) {
        goToStep(nextStep.id);
      }
    }
  };

  if (!isLoaded) {
    return (
      <>
        <Header locale={locale} setLocale={setLocale} showProgress total={steps.length} completed={0} />
        <div className="pt-14 min-h-screen" />
      </>
    );
  }

  return (
    <>
      <Header
        locale={locale}
        setLocale={setLocale}
        showProgress
        completed={completedSteps.length}
        total={steps.length}
      />

      <div className="pt-14 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 py-8">
          {allComplete ? (
            <div>
              <CompletionScreen onReset={resetProgress} locale={locale} />
              <CheatSheet locale={locale} />
            </div>
          ) : (
            <div className="flex gap-8">
              <StepperSidebar
                steps={steps}
                currentStepId={currentStep}
                completedSteps={completedSteps}
                onStepClick={goToStep}
                locale={locale}
              />

              <div className="flex-1 min-w-0">
                <StepCard
                  step={activeStep}
                  isComplete={isStepComplete(activeStep.id)}
                  onMarkComplete={handleMarkComplete}
                  locale={locale}
                />
                <StepNavigation
                  onPrev={handlePrev}
                  onNext={handleNext}
                  hasPrev={currentStepIndex > 0}
                  hasNext={currentStepIndex < steps.length - 1}
                  locale={locale}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

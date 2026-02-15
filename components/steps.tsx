import { ChevronLeft, ChevronRight } from 'lucide-react'

export interface Step {
  title: string
  content: string
  icon?: React.ReactNode
}

interface StepsProps {
  steps: Step[]
  currentStep: number
  onNext: () => void
  onPrev: () => void
  onStepChange: (step: number) => void
}

export function Steps({
  steps,
  currentStep,
  onNext,
  onPrev,
  onStepChange,
}: StepsProps) {
  const isFirstStep = currentStep === 0
  const isLastStep = currentStep === steps.length - 1

  return (
    <div className="w-full space-y-8">
      {/* Progress Indicator */}
      <div className="flex gap-2 justify-center items-center">
        {steps.map((_, index) => (
          <button
            key={index}
            onClick={() => onStepChange(index)}
            className={`h-3 rounded-full transition-all duration-300 ${
              index === currentStep
                ? 'bg-primary w-8'
                : 'bg-muted w-3 hover:bg-muted-foreground/50'
            }`}
            aria-label={`Go to step ${index + 1}`}
          />
        ))}
      </div>

      {/* Step Counter */}
      <div className="text-center text-sm text-muted-foreground font-light">
        Step {currentStep + 1} of {steps.length}
      </div>

      {/* Step Content */}
      <div className="min-h-48 flex flex-col items-center justify-center space-y-6 animate-fade-in">
        {steps[currentStep].icon && (
          <div className="text-primary">{steps[currentStep].icon}</div>
        )}

        {steps[currentStep].title && (
          <h3 className="text-2xl md:text-3xl font-serif font-light text-foreground text-center">
            {steps[currentStep].title}
          </h3>
        )}

        <p className="text-lg leading-relaxed text-foreground/90 text-center max-w-xl">
          {steps[currentStep].content}
        </p>
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-4 justify-center items-center">
        <button
          onClick={onPrev}
          disabled={isFirstStep}
          className={`p-3 rounded-full transition-all duration-300 ${
            isFirstStep
              ? 'bg-muted text-muted-foreground cursor-not-allowed opacity-50'
              : 'bg-muted text-foreground hover:bg-primary hover:text-primary-foreground hover:scale-110'
          }`}
          aria-label="Previous step"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={onNext}
          disabled={isLastStep}
          className={`p-3 rounded-full transition-all duration-300 ${
            isLastStep
              ? 'bg-muted text-muted-foreground cursor-not-allowed opacity-50'
              : 'bg-primary text-primary-foreground hover:opacity-90 hover:scale-110'
          }`}
          aria-label="Next step"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  )
}

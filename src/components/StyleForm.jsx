import { useState } from 'react';

// Hairstyle images - Black African women with various styles (Unsplash stock photos)
const HAIRSTYLE_IMAGES = {
  knotless: 'https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?w=120&h=120&fit=crop&crop=face',
  box_braids: 'https://images.unsplash.com/photo-1611432579699-484f7990b127?w=120&h=120&fit=crop&crop=face',
  frontal: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=120&h=120&fit=crop&crop=face',
  glueless_wig: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=120&h=120&fit=crop&crop=face',
  silk_press: 'https://images.unsplash.com/photo-1611073615830-4e3e64945851?w=120&h=120&fit=crop&crop=face',
  twists: 'https://images.unsplash.com/photo-1618834705847-927b77498c7c?w=120&h=120&fit=crop&crop=face',
  cornrows: 'https://images.unsplash.com/photo-1634228877579-7236f158c61f?w=120&h=120&fit=crop&crop=face',
};

const QUESTIONS = [
  {
    id: 'hairstyle',
    question: 'What hairstyle are you considering?',
    hasImages: true,
    options: [
      { value: 'knotless', label: 'Knotless Braids' },
      { value: 'box_braids', label: 'Box Braids' },
      { value: 'frontal', label: 'Frontal / Closure Wig' },
      { value: 'glueless_wig', label: 'Glueless Wig' },
      { value: 'silk_press', label: 'Silk Press' },
      { value: 'twists', label: 'Twists / Locs' },
      { value: 'cornrows', label: 'Cornrows / Natural Styles' },
    ],
  },
  {
    id: 'faceShape',
    question: 'What is your face shape?',
    subtitle: 'If unsure, choose the closest match',
    options: [
      { value: 'oval', label: 'Oval' },
      { value: 'round', label: 'Round' },
      { value: 'square', label: 'Square' },
      { value: 'heart', label: 'Heart' },
      { value: 'unsure', label: 'Not sure' },
    ],
  },
  {
    id: 'foreheadSize',
    question: 'How would you describe your forehead?',
    options: [
      { value: 'small', label: 'Small' },
      { value: 'medium', label: 'Medium' },
      { value: 'prominent', label: 'Prominent' },
      { value: 'unsure', label: 'Not sure' },
    ],
  },
  {
    id: 'lifestyle',
    question: 'What best describes your daily routine?',
    options: [
      { value: 'busy', label: 'Very busy / always on the move' },
      { value: 'office', label: 'Office / structured routine' },
      { value: 'indoors', label: 'Mostly indoors' },
      { value: 'active', label: 'Active / gym / physical work' },
    ],
  },
  {
    id: 'attention',
    question: 'How do you feel about attention?',
    options: [
      { value: 'subtle', label: 'I prefer subtle styles' },
      { value: 'balanced', label: 'Balanced — not too bold, not too plain' },
      { value: 'neutral', label: "I don't mind attention" },
      { value: 'bold', label: 'I enjoy standing out' },
    ],
  },
  {
    id: 'maintenance',
    question: 'How much maintenance can you handle?',
    options: [
      { value: 'low', label: 'Low — peace of mind is important' },
      { value: 'medium', label: 'Medium — I can manage some upkeep' },
      { value: 'high', label: "High — I don't mind regular care" },
    ],
  },
];

function ProgressBar({ current, total }) {
  const percentage = ((current + 1) / total) * 100;
  return (
    <div className="w-full bg-primary-200/50 rounded-full h-1 sm:h-1.5 mb-6 sm:mb-8">
      <div
        className="bg-gradient-to-r from-primary-500 to-primary-600 h-1 sm:h-1.5 rounded-full transition-all duration-300 ease-out"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

function HairstyleOption({ option, selected, onClick }) {
  return (
    <button
      onClick={() => onClick(option.value)}
      className={`w-full text-left p-2.5 sm:p-3 rounded-xl border-2 transition-all duration-200 active:scale-[0.98] ${
        selected
          ? 'border-primary-500 bg-primary-50'
          : 'border-primary-200/60 bg-white/60 hover:border-primary-300 hover:bg-white/80'
      }`}
    >
      <div className="flex items-center gap-3 sm:gap-4">
        <img
          src={HAIRSTYLE_IMAGES[option.value]}
          alt={`${option.label} style illustration`}
          className="w-11 h-11 sm:w-14 sm:h-14 rounded-lg object-cover flex-shrink-0"
        />
        <span className={`font-medium text-sm sm:text-base ${selected ? 'text-primary-900' : 'text-primary-800'}`}>
          {option.label}
        </span>
        {selected && (
          <svg className="w-4 h-4 sm:w-5 sm:h-5 text-primary-600 ml-auto flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        )}
      </div>
    </button>
  );
}

function OptionButton({ option, selected, onClick }) {
  return (
    <button
      onClick={() => onClick(option.value)}
      className={`w-full text-left p-3.5 sm:p-4 rounded-xl border-2 transition-all duration-200 active:scale-[0.98] ${
        selected
          ? 'border-primary-500 bg-primary-50 text-primary-900'
          : 'border-primary-200/60 bg-white/60 text-primary-800 hover:border-primary-300 hover:bg-white/80'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-medium text-sm sm:text-base">{option.label}</span>
        {selected && (
          <svg className="w-4 h-4 sm:w-5 sm:h-5 text-primary-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        )}
      </div>
    </button>
  );
}

export default function StyleForm({ onComplete, onBack }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const currentQuestion = QUESTIONS[currentStep];
  const isLastStep = currentStep === QUESTIONS.length - 1;

  const handleSelect = (value) => {
    const newAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(newAnswers);

    if (isLastStep) {
      onComplete(newAnswers);
    } else {
      setTimeout(() => {
        setCurrentStep(currentStep + 1);
      }, 200);
    }
  };

  const handleBack = () => {
    if (currentStep === 0) {
      onBack();
    } else {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen min-h-dvh flex flex-col px-4 sm:px-6 py-6 sm:py-8 safe-area-top safe-area-bottom">
      <div className="max-w-md w-full mx-auto flex-1 flex flex-col">
        <button
          onClick={handleBack}
          className="flex items-center gap-1.5 sm:gap-2 text-primary-600 hover:text-primary-700 mb-3 sm:mb-4 transition-colors self-start active:scale-95 p-1 -ml-1"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="text-sm font-medium">Back</span>
        </button>

        <ProgressBar current={currentStep} total={QUESTIONS.length} />

        <div className="flex-1 animate-fade-in" key={currentStep}>
          <p className="text-[10px] sm:text-xs text-primary-500 uppercase tracking-wider mb-1.5 sm:mb-2">
            Question {currentStep + 1} of {QUESTIONS.length}
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-primary-900 mb-1.5 sm:mb-2">
            {currentQuestion.question}
          </h2>
          {currentQuestion.subtitle && (
            <p className="text-primary-600 text-xs sm:text-sm mb-4 sm:mb-6">{currentQuestion.subtitle}</p>
          )}
          {!currentQuestion.subtitle && <div className="mb-4 sm:mb-6" />}

          <div className="space-y-2.5 sm:space-y-3 overflow-y-auto max-h-[calc(100dvh-280px)] sm:max-h-none pb-2">
            {currentQuestion.options.map((option) => (
              currentQuestion.hasImages ? (
                <HairstyleOption
                  key={option.value}
                  option={option}
                  selected={answers[currentQuestion.id] === option.value}
                  onClick={handleSelect}
                />
              ) : (
                <OptionButton
                  key={option.value}
                  option={option}
                  selected={answers[currentQuestion.id] === option.value}
                  onClick={handleSelect}
                />
              )
            ))}
          </div>
        </div>

        <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-primary-200/50">
          <p className="text-[10px] sm:text-xs text-center text-primary-400">
            Your answers are not stored or shared
          </p>
        </div>
      </div>
    </div>
  );
}

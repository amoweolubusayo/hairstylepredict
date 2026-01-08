import { useState } from 'react';

const QUESTIONS = [
  {
    id: 'hairstyle',
    question: 'What hairstyle are you considering?',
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
    <div className="w-full bg-primary-200/50 rounded-full h-1.5 mb-8">
      <div
        className="bg-gradient-to-r from-primary-500 to-primary-600 h-1.5 rounded-full transition-all duration-300 ease-out"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

function OptionButton({ option, selected, onClick }) {
  return (
    <button
      onClick={() => onClick(option.value)}
      className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
        selected
          ? 'border-primary-500 bg-primary-50 text-primary-900'
          : 'border-primary-200/60 bg-white/60 text-primary-800 hover:border-primary-300 hover:bg-white/80'
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-medium">{option.label}</span>
        {selected && (
          <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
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
    <div className="min-h-screen flex flex-col px-6 py-8">
      <div className="max-w-md w-full mx-auto flex-1 flex flex-col">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-4 transition-colors self-start"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="text-sm font-medium">Back</span>
        </button>

        <ProgressBar current={currentStep} total={QUESTIONS.length} />

        <div className="flex-1 animate-fade-in" key={currentStep}>
          <p className="text-xs text-primary-500 uppercase tracking-wider mb-2">
            Question {currentStep + 1} of {QUESTIONS.length}
          </p>
          <h2 className="text-2xl font-bold text-primary-900 mb-2">
            {currentQuestion.question}
          </h2>
          {currentQuestion.subtitle && (
            <p className="text-primary-600 text-sm mb-6">{currentQuestion.subtitle}</p>
          )}
          {!currentQuestion.subtitle && <div className="mb-6" />}

          <div className="space-y-3">
            {currentQuestion.options.map((option) => (
              <OptionButton
                key={option.value}
                option={option}
                selected={answers[currentQuestion.id] === option.value}
                onClick={handleSelect}
              />
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-primary-200/50">
          <p className="text-xs text-center text-primary-400">
            Your answers are not stored or shared
          </p>
        </div>
      </div>
    </div>
  );
}

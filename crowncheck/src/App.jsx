import { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import StyleForm from './components/StyleForm';
import Results from './components/Results';
import { generatePrediction } from './predictionEngine';

const SCREENS = {
  WELCOME: 'welcome',
  FORM: 'form',
  RESULTS: 'results',
};

function App() {
  const [currentScreen, setCurrentScreen] = useState(SCREENS.WELCOME);
  const [prediction, setPrediction] = useState(null);

  const handleStart = () => {
    setCurrentScreen(SCREENS.FORM);
  };

  const handleFormComplete = (answers) => {
    const result = generatePrediction(answers);
    setPrediction(result);
    setCurrentScreen(SCREENS.RESULTS);
  };

  const handleBackToWelcome = () => {
    setCurrentScreen(SCREENS.WELCOME);
  };

  const handleStartOver = () => {
    setPrediction(null);
    setCurrentScreen(SCREENS.WELCOME);
  };

  return (
    <div className="font-sans antialiased text-primary-900">
      {currentScreen === SCREENS.WELCOME && (
        <WelcomeScreen onStart={handleStart} />
      )}
      {currentScreen === SCREENS.FORM && (
        <StyleForm onComplete={handleFormComplete} onBack={handleBackToWelcome} />
      )}
      {currentScreen === SCREENS.RESULTS && prediction && (
        <Results prediction={prediction} onStartOver={handleStartOver} />
      )}
    </div>
  );
}

export default App;

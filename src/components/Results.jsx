// Hairstyle images - Black African women with various styles (Unsplash stock photos)
const HAIRSTYLE_IMAGES = {
  'Knotless Braids': 'https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?w=200&h=200&fit=crop&crop=face',
  'Box Braids': 'https://images.unsplash.com/photo-1611432579699-484f7990b127?w=200&h=200&fit=crop&crop=face',
  'Frontal / Closure Wig': 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop&crop=face',
  'Glueless Wig': 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=200&h=200&fit=crop&crop=face',
  'Silk Press': 'https://images.unsplash.com/photo-1611073615830-4e3e64945851?w=200&h=200&fit=crop&crop=face',
  'Twists / Locs': 'https://images.unsplash.com/photo-1618834705847-927b77498c7c?w=200&h=200&fit=crop&crop=face',
  'Cornrows / Natural Styles': 'https://images.unsplash.com/photo-1634228877579-7236f158c61f?w=200&h=200&fit=crop&crop=face',
};

function ScoreRing({ score, label, labelColor, styleImage, styleName }) {
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const colorMap = {
    green: { ring: '#059669', bg: '#d1fae5', text: '#065f46' },
    blue: { ring: '#2563eb', bg: '#dbeafe', text: '#1e40af' },
    amber: { ring: '#d97706', bg: '#fef3c7', text: '#92400e' },
    red: { ring: '#dc2626', bg: '#fee2e2', text: '#991b1b' },
  };

  const colors = colorMap[labelColor] || colorMap.blue;

  return (
    <div className="relative flex flex-col items-center">
      <div className="relative">
        <svg className="progress-ring w-32 h-32 sm:w-40 sm:h-40" viewBox="0 0 128 128">
          <circle
            className="text-primary-200"
            strokeWidth="6"
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx="64"
            cy="64"
          />
          <circle
            className="progress-ring-circle"
            strokeWidth="6"
            strokeLinecap="round"
            stroke={colors.ring}
            fill="transparent"
            r={radius}
            cx="64"
            cy="64"
            style={{
              strokeDasharray: circumference,
              strokeDashoffset: offset,
            }}
          />
        </svg>
        {/* Hairstyle image in center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src={styleImage}
            alt={`${styleName} style illustration`}
            className="w-20 h-20 sm:w-28 sm:h-28 rounded-full object-cover border-3 sm:border-4 border-white shadow-lg"
          />
        </div>
      </div>
      {/* Score badge */}
      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-white rounded-full px-2.5 sm:px-3 py-0.5 sm:py-1 shadow-md border border-primary-100">
        <span className="text-lg sm:text-xl font-bold text-primary-900">{score}%</span>
      </div>
      <div
        className="mt-5 sm:mt-6 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-semibold"
        style={{ backgroundColor: colors.bg, color: colors.text }}
      >
        {label}
      </div>
    </div>
  );
}

function Section({ icon, title, children, delay = 0 }) {
  const delayClass = delay === 1 ? 'animate-fade-in-delay-1' : delay === 2 ? 'animate-fade-in-delay-2' : delay === 3 ? 'animate-fade-in-delay-3' : 'animate-fade-in';

  return (
    <div className={`bg-white/70 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-5 ${delayClass}`}>
      <div className="flex items-start gap-2.5 sm:gap-3">
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-primary-900 mb-1.5 sm:mb-2 text-sm sm:text-base">{title}</h3>
          <div className="text-primary-700 text-xs sm:text-sm leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Results({ prediction, onStartOver }) {
  const styleImage = HAIRSTYLE_IMAGES[prediction.styleName] || HAIRSTYLE_IMAGES['Knotless Braids'];

  return (
    <div className="min-h-screen min-h-dvh px-4 sm:px-6 py-6 sm:py-8 safe-area-top safe-area-bottom">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-6 sm:mb-8 animate-fade-in">
          <p className="text-primary-600 text-xs sm:text-sm mb-1.5 sm:mb-2">Your prediction for</p>
          <h1 className="text-xl sm:text-2xl font-bold text-primary-900 mb-4 sm:mb-6">
            {prediction.styleName}
          </h1>
          <ScoreRing
            score={prediction.score}
            label={prediction.label}
            labelColor={prediction.labelColor}
            styleImage={styleImage}
            styleName={prediction.styleName}
          />
          <p className="text-xs sm:text-sm text-primary-500 mt-3 sm:mt-4">
            Suitability range: {prediction.scoreRange}
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          <Section
            icon={
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            }
            title="Why This Style Works"
            delay={1}
          >
            <ul className="space-y-1.5 sm:space-y-2">
              {prediction.whyItWorks.map((reason, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-primary-400 mt-0.5">-</span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section
            icon={
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            }
            title="What to Watch Out For"
            delay={2}
          >
            <p>{prediction.challenge}</p>
          </Section>

          <Section
            icon={
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
              </svg>
            }
            title="Style Adjustment Tip"
            delay={3}
          >
            <p>{prediction.recommendation}</p>
          </Section>

          <div className="bg-primary-100/50 rounded-xl sm:rounded-2xl p-4 sm:p-5 animate-fade-in-delay-3">
            <div className="flex items-start gap-2.5 sm:gap-3">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-primary-200/70 flex items-center justify-center flex-shrink-0">
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-primary-900 mb-1 text-sm sm:text-base">A Note on Confidence</h3>
                <p className="text-primary-700 text-xs sm:text-sm leading-relaxed">
                  {prediction.confidenceNote}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 sm:mt-8">
          <button
            onClick={onStartOver}
            className="w-full py-3.5 sm:py-4 px-6 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-xl shadow-lg shadow-primary-600/30 hover:shadow-xl hover:shadow-primary-600/40 active:scale-[0.98] transform hover:-translate-y-0.5 transition-all duration-200 text-sm sm:text-base"
          >
            Check Another Style
          </button>
        </div>

        <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-primary-200/50 text-center space-y-3 sm:space-y-4">
          <p className="text-[10px] sm:text-xs text-primary-500 leading-relaxed">
            {prediction.disclaimer}
          </p>

          {/* Photo Disclaimer */}
          <p className="text-[10px] sm:text-xs text-primary-400 leading-relaxed">
            Photos used are stock images from Unsplash for illustration purposes only.
            They do not represent actual users or endorsements of this app.
          </p>
        </div>
      </div>
    </div>
  );
}

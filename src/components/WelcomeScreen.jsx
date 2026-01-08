// Avatar photos - Black African women (Unsplash stock photos for illustration only)
const AVATARS = [
  'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150&h=150&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=150&h=150&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?w=150&h=150&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1611432579699-484f7990b127?w=150&h=150&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&h=150&fit=crop&crop=face',
];

export default function WelcomeScreen({ onStart }) {
  return (
    <div className="min-h-screen min-h-dvh flex flex-col items-center justify-center px-4 sm:px-6 py-8 sm:py-12 safe-area-top safe-area-bottom">
      <div className="max-w-md w-full text-center animate-fade-in">
        {/* Hero Image Section */}
        <div className="mb-6 sm:mb-8">
          <div className="relative w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-4 sm:mb-6">
            {/* Central large avatar */}
            <img
              src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop&crop=face"
              alt="Illustration of hairstyle"
              className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-white shadow-xl"
            />
            {/* Decorative ring */}
            <div className="absolute inset-0 rounded-full border-4 border-primary-300/50 animate-pulse" style={{ transform: 'scale(1.15)' }}></div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-primary-900 mb-2 sm:mb-3 tracking-tight px-2">
            Will this hairstyle actually suit you?
          </h1>
          <p className="text-primary-700 text-base sm:text-lg leading-relaxed px-2">
            Before you spend money, time, and energy — get a realistic style prediction based on your face, lifestyle, and maintenance preferences.
          </p>
        </div>

        {/* Social Proof - Avatars */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-0 mb-5 sm:mb-6">
          <div className="flex -space-x-2 sm:-space-x-3">
            {AVATARS.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Style illustration ${i + 1}`}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white object-cover shadow-sm"
              />
            ))}
          </div>
          <p className="sm:ml-4 text-xs sm:text-sm text-primary-700">
            <span className="font-semibold">2,000+</span> style checks this month
          </p>
        </div>

        {/* Feature List */}
        <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 text-left bg-white/50 rounded-2xl p-4 sm:p-6 backdrop-blur-sm">
          <div className="flex items-start gap-3">
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-primary-800 text-sm">Honest predictions, not hype</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-primary-800 text-sm">Based on real patterns and lived experience</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-primary-800 text-sm">Takes less than 2 minutes</p>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mb-6 sm:mb-8 bg-white/70 rounded-2xl p-4 sm:p-5 backdrop-blur-sm">
          <div className="flex items-start gap-3 sm:gap-4">
            <img
              src="https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=100&h=100&fit=crop&crop=face"
              alt="Testimonial illustration"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover flex-shrink-0"
            />
            <div className="text-left">
              <p className="text-primary-800 text-xs sm:text-sm italic leading-relaxed">
                "Saved me from installing a frontal that wouldn't have suited my lifestyle. The maintenance warning was spot on!"
              </p>
              <p className="text-primary-600 text-xs mt-1.5 sm:mt-2 font-medium">— Adaeze, Lagos</p>
            </div>
          </div>
        </div>

        <button
          onClick={onStart}
          className="w-full py-3.5 sm:py-4 px-6 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-xl shadow-lg shadow-primary-600/30 hover:shadow-xl hover:shadow-primary-600/40 active:scale-[0.98] transform hover:-translate-y-0.5 transition-all duration-200 text-base"
        >
          Check My Style
        </button>

        <p className="mt-4 sm:mt-6 text-xs text-primary-500">
          No account needed. Your answers stay on your device.
        </p>

        {/* Photo Disclaimer */}
        <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-primary-200/50">
          <p className="text-[10px] sm:text-xs text-primary-400 leading-relaxed">
            Photos used are stock images from Unsplash for illustration purposes only.
            They do not represent actual users or endorsements.
            If you are a photographer or subject and wish to have an image removed,
            please contact us.
          </p>
        </div>
      </div>
    </div>
  );
}

// Avatar photos - Black women
const AVATARS = [
  'https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=150&h=150&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1592124549776-a7f0cc973b24?w=150&h=150&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1611432579699-484f7990b127?w=150&h=150&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150&h=150&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?w=150&h=150&fit=crop&crop=face',
];

const TESTIMONIALS = [
  { name: 'Adaeze', text: 'Saved me from a style I would have regretted!' },
  { name: 'Funke', text: 'Finally, honest advice before spending my money.' },
  { name: 'Chidinma', text: 'The maintenance warning was so accurate.' },
];

export default function WelcomeScreen({ onStart }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <div className="max-w-md w-full text-center animate-fade-in">
        {/* Hero Image Section */}
        <div className="mb-8">
          <div className="relative w-32 h-32 mx-auto mb-6">
            {/* Central large avatar */}
            <img
              src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop&crop=face"
              alt="Woman with beautiful hairstyle"
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl"
            />
            {/* Decorative ring */}
            <div className="absolute inset-0 rounded-full border-4 border-primary-300/50 animate-pulse" style={{ transform: 'scale(1.15)' }}></div>
          </div>

          <h1 className="text-3xl font-bold text-primary-900 mb-3 tracking-tight">
            Will this hairstyle actually suit you?
          </h1>
          <p className="text-primary-700 text-lg leading-relaxed">
            Before you spend money, time, and energy — get a realistic style prediction based on your face, lifestyle, and maintenance preferences.
          </p>
        </div>

        {/* Social Proof - Avatars */}
        <div className="flex items-center justify-center mb-6">
          <div className="flex -space-x-3">
            {AVATARS.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`User ${i + 1}`}
                className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm"
              />
            ))}
          </div>
          <p className="ml-4 text-sm text-primary-700">
            <span className="font-semibold">2,000+</span> style checks this month
          </p>
        </div>

        {/* Feature List */}
        <div className="space-y-4 mb-8 text-left bg-white/50 rounded-2xl p-6 backdrop-blur-sm">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-3.5 h-3.5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-primary-800 text-sm">Honest predictions, not hype</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-3.5 h-3.5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-primary-800 text-sm">Based on real patterns and lived experience</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-3.5 h-3.5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-primary-800 text-sm">Takes less than 2 minutes</p>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mb-8 bg-white/70 rounded-2xl p-5 backdrop-blur-sm">
          <div className="flex items-start gap-4">
            <img
              src="https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=100&h=100&fit=crop&crop=face"
              alt="Adaeze"
              className="w-12 h-12 rounded-full object-cover flex-shrink-0"
            />
            <div className="text-left">
              <p className="text-primary-800 text-sm italic leading-relaxed">
                "Saved me from installing a frontal that wouldn't have suited my lifestyle. The maintenance warning was spot on!"
              </p>
              <p className="text-primary-600 text-xs mt-2 font-medium">— Adaeze, Lagos</p>
            </div>
          </div>
        </div>

        <button
          onClick={onStart}
          className="w-full py-4 px-6 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-xl shadow-lg shadow-primary-600/30 hover:shadow-xl hover:shadow-primary-600/40 transform hover:-translate-y-0.5 transition-all duration-200"
        >
          Check My Style
        </button>

        <p className="mt-6 text-xs text-primary-500">
          No account needed. Your answers stay on your device.
        </p>
      </div>
    </div>
  );
}

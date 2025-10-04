'use client';

export default function Hero() {
  const trustedLogos = ["Harvard", "Nvidia", "Meta", "Notion", "Coursera"];

  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-teal-900/20 via-transparent to-transparent"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>

      <div className="relative max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-2 mb-6 animate-slide-up">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-emerald-400 text-sm font-medium">Join 350,000+ AI Adopters</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <span className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
            Everything you need to
          </span>
          <br />
          <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
            master AI tools
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
          Discover, compare, and learn how to use the best AI tools to supercharge your productivity and creativity.
        </p>

        {/* CTA Button */}
        <button className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all transform hover:scale-105 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <span>Get Started Free</span>
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>

        {/* Trusted By */}
        <div className="mt-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <p className="text-slate-500 text-sm uppercase tracking-wider mb-6">Trusted By</p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {trustedLogos.map((logo, index) => (
              <div
                key={index}
                className="px-6 py-3 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-lg hover:border-emerald-500/50 transition-all hover:scale-110"
              >
                <span className="text-slate-400 font-semibold">{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

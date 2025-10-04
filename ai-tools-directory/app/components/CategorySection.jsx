'use client';

import { categories, trendingCategories } from '../data/categories';

export default function CategorySection() {
  return (
    <>
      {/* Trending Categories */}
      <section className="py-16 px-4 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="text-3xl">🔥</span>
              <h2 className="text-3xl font-bold text-white">Trending Categories</h2>
            </div>
            <p className="text-slate-400">
              Explore our editorial favorites and popular AI tools in these trending categories
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {trendingCategories.map((category, index) => (
              <a
                key={index}
                href={`#${category.toLowerCase()}`}
                className="group px-6 py-3 bg-gradient-to-r from-slate-800 to-slate-700 hover:from-emerald-600 hover:to-teal-600 border border-slate-600 hover:border-emerald-500 rounded-full text-white font-medium transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/25"
              >
                {category}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Main Categories Grid */}
      <section className="py-20 px-4 bg-gradient-to-b from-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">AI Tool Categories</h2>
            <p className="text-slate-400">
              We've categorized <span className="text-emerald-400 font-semibold">2500+</span> AI tools into 10 categories
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {categories.map((category) => (
              <a
                key={category.id}
                href={`#${category.name.toLowerCase()}`}
                className="group relative bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 hover:border-emerald-500/50 transition-all duration-300 hover:transform hover:scale-105 overflow-hidden"
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform">
                    {category.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-slate-400">
                    {category.count} Tools
                  </p>
                </div>

                {/* Arrow Icon */}
                <div className="absolute bottom-4 right-4 text-slate-600 group-hover:text-emerald-400 transition-colors">
                  <svg className="w-6 h-6 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

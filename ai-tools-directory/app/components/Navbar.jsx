'use client';

import { useState } from 'react';

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-8">
            <a href="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform">
                <span className="text-xl font-bold text-white">AI</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                ToolHub
              </span>
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6">
              <a href="#tools" className="text-slate-300 hover:text-emerald-400 transition-colors">
                AI Tools
              </a>
              <a href="#business" className="text-slate-300 hover:text-emerald-400 transition-colors">
                Business
              </a>
              <a href="#resources" className="text-slate-300 hover:text-emerald-400 transition-colors">
                Resources
              </a>
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className={`relative ${searchOpen ? 'w-64' : 'w-10'} transition-all duration-300`}>
              {searchOpen && (
                <input
                  type="text"
                  placeholder="Search tools..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  autoFocus
                  onBlur={() => setSearchOpen(false)}
                />
              )}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="absolute right-0 top-0 w-10 h-10 flex items-center justify-center text-slate-400 hover:text-emerald-400 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>

            {/* Auth Buttons */}
            <button className="hidden sm:block text-slate-300 hover:text-white transition-colors">
              Login
            </button>
            <button className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white px-4 py-2 rounded-lg font-medium transition-all transform hover:scale-105">
              Join Free
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { categories, featuredTools } from './lib/data';
import { FilterState } from './lib/types';
import Search from './components/Search';
import Filters from './components/Filters';
import CategoryCard from './components/CategoryCard';
import ToolCard from './components/ToolCard';

export default function Home() {
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    selectedCategories: [],
    selectedPricing: [],
    expertRated: false,
    selectedFeatures: []
  });


  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Discover, compare, and choose from 25+ curated AI tools across 12 professional categories
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            From students to space personnel, find the perfect AI solution for your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Start Exploring
            </button>
            <Link 
              href="/compare"
              className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Compare Tools
            </Link>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Search 
            searchQuery={filters.searchQuery}
            onSearchChange={(query) => {
              setFilters(prev => ({ ...prev, searchQuery: query }));
              if (query) {
                window.location.href = `/search?q=${encodeURIComponent(query)}`;
              }
            }}
          />
          
          <Filters
            selectedPricing={filters.selectedPricing}
            expertRated={filters.expertRated}
            onPricingChange={(pricing) => setFilters(prev => ({ ...prev, selectedPricing: pricing }))}
            onExpertRatedChange={(expertRated) => setFilters(prev => ({ ...prev, expertRated }))}
          />
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Explore AI Tools by Category
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <CategoryCard 
                key={category.id} 
                category={category}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tools Section */}
      <section id="featured" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Featured & Expert-Rated Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
          <div className="text-center">
            <Link 
              href="/search"
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
            >
              View All Tools
            </Link>
          </div>
        </div>
      </section>

      {/* Comparison CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Compare AI Tools Side by Side
          </h2>
          <p className="text-xl mb-8 text-purple-100">
            This hub helped us save hours finding the right AI tool for our business
          </p>
          <Link 
            href="/compare"
            className="bg-white hover:bg-gray-100 text-purple-600 px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
          >
            Start Comparing
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">AI</span>
                </div>
                <span className="text-xl font-bold">AI Tools Directory</span>
              </div>
              <p className="text-gray-400">
                Discover, compare, and choose the best AI tools for your needs.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Categories</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Education</a></li>
                <li><a href="#" className="hover:text-white">Marketing</a></li>
                <li><a href="#" className="hover:text-white">Healthcare</a></li>
                <li><a href="#" className="hover:text-white">Finance</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Tools</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/search" className="hover:text-white">Browse All</Link></li>
                <li><Link href="/compare" className="hover:text-white">Compare</Link></li>
                <li><a href="#featured" className="hover:text-white">Featured</a></li>
                <li><a href="#" className="hover:text-white">Expert Rated</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Privacy</a></li>
                <li><a href="#" className="hover:text-white">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 AI Tools Directory. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

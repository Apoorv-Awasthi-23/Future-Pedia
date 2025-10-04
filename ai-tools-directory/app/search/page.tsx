'use client';

import React, { useState, useMemo } from 'react';
import { allTools } from '../lib/data';
import { FilterState } from '../lib/types';
import Search from '../components/Search';
import Filters from '../components/Filters';
import ToolCard from '../components/ToolCard';

export default function SearchPage() {
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    selectedCategories: [],
    selectedPricing: [],
    expertRated: false,
    selectedFeatures: []
  });

  const filteredTools = useMemo(() => {
    return allTools.filter(tool => {
      // Search query filter
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchesSearch = 
          tool.name.toLowerCase().includes(query) ||
          tool.description.toLowerCase().includes(query) ||
          tool.features.some(feature => feature.toLowerCase().includes(query)) ||
          tool.tags.some(tag => tag.toLowerCase().includes(query));
        
        if (!matchesSearch) return false;
      }

      // Pricing filter
      if (filters.selectedPricing.length > 0) {
        if (!filters.selectedPricing.includes(tool.pricing)) return false;
      }

      // Expert rated filter
      if (filters.expertRated && !tool.expertRated) return false;

      // Category filter
      if (filters.selectedCategories.length > 0) {
        if (!filters.selectedCategories.includes(tool.category.id)) return false;
      }

      return true;
    });
  }, [filters]);

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">Find Your Perfect AI Tool</h1>
          
          <div className="mb-6">
            <Search 
              searchQuery={filters.searchQuery}
              onSearchChange={(query) => setFilters(prev => ({ ...prev, searchQuery: query }))}
            />
          </div>

          <Filters
            selectedPricing={filters.selectedPricing}
            expertRated={filters.expertRated}
            onPricingChange={(pricing) => setFilters(prev => ({ ...prev, selectedPricing: pricing }))}
            onExpertRatedChange={(expertRated) => setFilters(prev => ({ ...prev, expertRated }))}
          />
        </div>

        <div className="mb-4">
          <p className="text-gray-600">
            Showing {filteredTools.length} of {allTools.length} tools
          </p>
        </div>

        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No tools match your current filters.</p>
            <button 
              onClick={() => setFilters({
                searchQuery: '',
                selectedCategories: [],
                selectedPricing: [],
                expertRated: false,
                selectedFeatures: []
              })}
              className="mt-4 text-blue-500 hover:text-blue-600"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
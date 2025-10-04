'use client';

import React from 'react';
import Link from 'next/link';
import { Tool } from '../lib/types';

interface ToolCardProps {
  tool: Tool;
}

export default function ToolCard({ tool }: ToolCardProps) {
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
          </svg>
        );
      } else {
        stars.push(
          <svg key={i} className="w-4 h-4 text-gray-300 fill-current" viewBox="0 0 20 20">
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
          </svg>
        );
      }
    }
    return stars;
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
            <span className="text-xl">{tool.name.charAt(0)}</span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{tool.name}</h3>
            <p className="text-sm text-gray-500">{tool.shortDescription}</p>
          </div>
        </div>
        <span className={`px-2 py-1 text-xs rounded-full capitalize ${
          tool.pricing === 'free' ? 'bg-green-100 text-green-800' :
          tool.pricing === 'freemium' ? 'bg-blue-100 text-blue-800' :
          tool.pricing === 'paid' ? 'bg-yellow-100 text-yellow-800' :
          'bg-purple-100 text-purple-800'
        }`}>
          {tool.pricing}
        </span>
      </div>
      
      <div className="flex items-center space-x-2 mb-3">
        <div className="flex">
          {renderStars(tool.rating)}
        </div>
        <span className="text-sm font-medium text-gray-700">{tool.rating}</span>
        {tool.expertRated && (
          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Expert Rated</span>
        )}
      </div>
      
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {tool.features.slice(0, 2).map((feature, index) => (
            <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
              {feature}
            </span>
          ))}
          {tool.features.length > 2 && (
            <span className="text-xs text-gray-500">+{tool.features.length - 2} more</span>
          )}
        </div>
      </div>
      
      <div className="flex space-x-2">
        <Link 
          href={`/tool/${tool.id}`}
          className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-200 transition-colors text-center text-sm"
        >
          Details
        </Link>
        <button 
          onClick={() => window.open(tool.website, '_blank')}
          className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors text-sm"
        >
          Visit Site
        </button>
      </div>
    </div>
  );
}
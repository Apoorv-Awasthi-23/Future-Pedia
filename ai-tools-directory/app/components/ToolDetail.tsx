import React from 'react';
import { Tool } from '../lib/types';

interface ToolDetailProps {
  tool: Tool;
}

export default function ToolDetail({ tool }: ToolDetailProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-start space-x-6 mb-6">
          <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
            <span className="text-2xl">{tool.name.charAt(0)}</span>
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{tool.name}</h1>
            <p className="text-gray-600 text-lg">{tool.shortDescription}</p>
            <div className="flex items-center space-x-4 mt-3">
              <span className="text-lg font-semibold text-yellow-500">★ {tool.rating}</span>
              <span className={`px-3 py-1 rounded-full text-sm capitalize ${
                tool.pricing === 'free' ? 'bg-green-100 text-green-800' :
                tool.pricing === 'freemium' ? 'bg-blue-100 text-blue-800' :
                tool.pricing === 'paid' ? 'bg-yellow-100 text-yellow-800' :
                'bg-purple-100 text-purple-800'
              }`}>
                {tool.pricing}
              </span>
              {tool.expertRated && (
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Expert Rated</span>
              )}
            </div>
          </div>
        </div>
        
        <div className="prose max-w-none mb-6">
          <p className="text-gray-700 leading-relaxed">{tool.description}</p>
        </div>
        
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {tool.features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-2">
                <span className="text-green-500">✓</span>
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex space-x-4">
          <a
            href={tool.website}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600 transition-colors"
          >
            Visit Website
          </a>
          <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-md hover:bg-gray-50 transition-colors">
            Add to Compare
          </button>
        </div>
      </div>
    </div>
  );
}
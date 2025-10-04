import React from 'react';
import { Tool } from '../lib/types';

interface ComparisonProps {
  tools: Tool[];
  onRemoveTool: (toolId: string) => void;
}

export default function Comparison({ tools, onRemoveTool }: ComparisonProps) {
  if (tools.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Compare AI Tools Side by Side</h2>
        <p className="text-gray-600 mb-8">Select tools to start comparing their features, pricing, and ratings.</p>
        <button className="bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600 transition-colors">
          Start Comparing
        </button>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200 rounded-lg">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Tool
            </th>
            {tools.map((tool) => (
              <th key={tool.id} className="px-6 py-3 text-center">
                <div className="flex items-center justify-center space-x-2">
                  <span className="font-semibold text-gray-900">{tool.name}</span>
                  <button
                    onClick={() => onRemoveTool(tool.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    ✕
                  </button>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          <tr>
            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              Rating
            </td>
            {tools.map((tool) => (
              <td key={tool.id} className="px-6 py-4 whitespace-nowrap text-center">
                <span className="text-yellow-500 font-semibold">★ {tool.rating}</span>
              </td>
            ))}
          </tr>
          <tr className="bg-gray-50">
            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              Pricing
            </td>
            {tools.map((tool) => (
              <td key={tool.id} className="px-6 py-4 whitespace-nowrap text-center">
                <span className={`px-2 py-1 text-xs rounded-full capitalize ${
                  tool.pricing === 'free' ? 'bg-green-100 text-green-800' :
                  tool.pricing === 'freemium' ? 'bg-blue-100 text-blue-800' :
                  tool.pricing === 'paid' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-purple-100 text-purple-800'
                }`}>
                  {tool.pricing}
                </span>
              </td>
            ))}
          </tr>
          <tr>
            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              Features
            </td>
            {tools.map((tool) => (
              <td key={tool.id} className="px-6 py-4 text-center">
                <div className="space-y-1">
                  {tool.features.map((feature, index) => (
                    <div key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                      {feature}
                    </div>
                  ))}
                </div>
              </td>
            ))}
          </tr>
          <tr className="bg-gray-50">
            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              Expert Rated
            </td>
            {tools.map((tool) => (
              <td key={tool.id} className="px-6 py-4 whitespace-nowrap text-center">
                {tool.expertRated ? (
                  <span className="text-green-500">✓</span>
                ) : (
                  <span className="text-gray-400">✗</span>
                )}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
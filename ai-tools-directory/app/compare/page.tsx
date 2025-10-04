'use client';

import React, { useState } from 'react';
import { allTools } from '../lib/data';
import { Tool } from '../lib/types';
import Comparison from '../components/Comparison';
import ToolCard from '../components/ToolCard';

export default function ComparePage() {
  const [selectedTools, setSelectedTools] = useState<Tool[]>([]);
  const [showToolSelection, setShowToolSelection] = useState(true);

  const handleAddTool = (tool: Tool) => {
    if (selectedTools.length < 4 && !selectedTools.find(t => t.id === tool.id)) {
      setSelectedTools([...selectedTools, tool]);
    }
  };

  const handleRemoveTool = (toolId: string) => {
    setSelectedTools(selectedTools.filter(tool => tool.id !== toolId));
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4 text-center">
            Compare AI Tools Side by Side
          </h1>
          <p className="text-gray-600 text-center mb-6">
            Select up to 4 tools to compare their features, pricing, and ratings.
          </p>
          
          {selectedTools.length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-blue-800 font-medium">Selected tools:</span>
                {selectedTools.map((tool) => (
                  <span 
                    key={tool.id}
                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                  >
                    {tool.name}
                    <button
                      onClick={() => handleRemoveTool(tool.id)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      ✕
                    </button>
                  </span>
                ))}
                {selectedTools.length < 4 && (
                  <button
                    onClick={() => setShowToolSelection(!showToolSelection)}
                    className="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    + Add more tools
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {selectedTools.length > 0 && (
          <div className="mb-8">
            <Comparison 
              tools={selectedTools}
              onRemoveTool={handleRemoveTool}
            />
          </div>
        )}

        {(selectedTools.length === 0 || showToolSelection) && (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              {selectedTools.length === 0 ? 'Choose tools to compare:' : 'Add more tools:'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allTools
                .filter(tool => !selectedTools.find(t => t.id === tool.id))
                .map((tool) => (
                  <div key={tool.id} className="relative">
                    <ToolCard tool={tool} />
                    <button
                      onClick={() => handleAddTool(tool)}
                      disabled={selectedTools.length >= 4}
                      className="absolute top-2 right-2 bg-blue-500 text-white w-8 h-8 rounded-full hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center text-lg font-bold"
                    >
                      +
                    </button>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
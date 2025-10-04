import React from 'react';
import { PricingType } from '../lib/types';

interface FiltersProps {
  selectedPricing: PricingType[];
  expertRated: boolean;
  onPricingChange: (pricing: PricingType[]) => void;
  onExpertRatedChange: (expertRated: boolean) => void;
}

export default function Filters({ 
  selectedPricing, 
  expertRated, 
  onPricingChange, 
  onExpertRatedChange 
}: FiltersProps) {
  const pricingOptions: PricingType[] = ['free', 'freemium', 'paid', 'enterprise'];

  const handlePricingToggle = (pricing: PricingType) => {
    if (selectedPricing.includes(pricing)) {
      onPricingChange(selectedPricing.filter(p => p !== pricing));
    } else {
      onPricingChange([...selectedPricing, pricing]);
    }
  };

  return (
    <div className="flex flex-wrap gap-4 items-center justify-center py-4">
      <div className="flex gap-2">
        <span className="font-medium text-gray-700">Pricing:</span>
        {pricingOptions.map((option) => (
          <button
            key={option}
            onClick={() => handlePricingToggle(option)}
            className={`px-3 py-1 rounded-full text-sm capitalize ${
              selectedPricing.includes(option)
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      
      <button
        onClick={() => onExpertRatedChange(!expertRated)}
        className={`px-3 py-1 rounded-full text-sm ${
          expertRated
            ? 'bg-blue-500 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
      >
        Expert Rated
      </button>
    </div>
  );
}
'use client';

import React from 'react';
import Link from 'next/link';
import { Category } from '../lib/types';

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link 
      href={`/category/${category.id}`}
      className="block bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200"
    >
      <div className="flex items-center space-x-3">
        <div className="text-3xl">
          {category.icon}
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 mb-1">
            {category.name}
          </h3>
          <p className="text-sm text-gray-600">
            {category.toolCount} tools
          </p>
        </div>
      </div>
    </Link>
  );
}
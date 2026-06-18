import { Category, Tool } from './types';

export const categories: Category[] = [
  {
    id: 'education',
    name: 'Education Industry',
    description: 'AI tools for educational institutions and learning',
    icon: '🎓',
    toolCount: 8
  },
  {
    id: 'marketing',
    name: 'Marketing & Advertising',
    description: 'AI-powered marketing and advertising solutions',
    icon: '📢',
    toolCount: 12
  },
  {
    id: 'sales',
    name: 'Sales & Retail',
    description: 'AI tools for sales optimization and retail',
    icon: '🛒',
    toolCount: 6
  },
  {
    id: 'operations',
    name: 'Operations & Manufacturing',
    description: 'AI solutions for operational efficiency',
    icon: '⚙️',
    toolCount: 5
  },
  {
    id: 'mining',
    name: 'Mining & Geology',
    description: 'AI tools for mining and geological analysis',
    icon: '⛏️',
    toolCount: 3
  },
  {
    id: 'finance',
    name: 'Finance & Banking',
    description: 'AI solutions for financial services',
    icon: '💰',
    toolCount: 9
  },
  {
    id: 'accounting',
    name: 'Accounting & Auditing',
    description: 'AI tools for accounting and auditing processes',
    icon: '📊',
    toolCount: 4
  },
  {
    id: 'agriculture',
    name: 'Agriculture & Farming',
    description: 'AI solutions for agriculture and farming',
    icon: '🌱',
    toolCount: 7
  },
  {
    id: 'research',
    name: 'Research & Analytics',
    description: 'AI tools for research and data analytics',
    icon: '📈',
    toolCount: 11
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Medical',
    description: 'AI solutions for healthcare and medical applications',
    icon: '🏥',
    toolCount: 10
  },
  {
    id: 'aerospace',
    name: 'Aerospace & Space',
    description: 'AI tools for aerospace and space technology',
    icon: '🚀',
    toolCount: 2
  },
  {
    id: 'technology',
    name: 'Technology & IT',
    description: 'AI tools for software development, game creation, and IT workflows',
    icon: '💻',
    toolCount: 1
  }
];

export const featuredTools: Tool[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    description: 'Advanced conversational AI for various professional tasks',
    shortDescription: 'Conversational AI',
    category: categories[1], // Marketing & Advertising
    pricing: 'freemium',
    features: ['Natural Language Processing', 'Content Generation', 'Code Assistance'],
    rating: 4.9,
    expertRated: true,
    logo: '/logos/chatgpt.png',
    website: 'https://openai.com/chatgpt',
    tags: ['chatbot', 'writing', 'coding']
  },
  {
    id: 'convetalk',
    name: 'ConveTalk',
    description: 'AI-powered conversation optimization tool',
    shortDescription: 'Conversation optimization',
    category: categories[1], // Marketing & Advertising
    pricing: 'paid',
    features: ['Conversation Analytics', 'Response Optimization'],
    rating: 4.8,
    expertRated: true,
    logo: '/logos/convetalk.png',
    website: 'https://convetalk.com',
    tags: ['conversation', 'analytics']
  },
  {
    id: 'synthesia',
    name: 'Synthesia',
    description: 'AI video generation platform for professional content',
    shortDescription: 'AI video generation',
    category: categories[1], // Marketing & Advertising
    pricing: 'paid',
    features: ['Video Generation', 'Avatar Creation', 'Multi-language'],
    rating: 4.8,
    expertRated: true,
    logo: '/logos/synthesia.png',
    website: 'https://synthesia.io',
    tags: ['video', 'avatar', 'content']
  },
  {
    id: 'foreigny',
    name: 'Foreigny',
    description: 'AI-powered language learning and translation tool',
    shortDescription: 'Language learning AI',
    category: categories[0], // Education Industry
    pricing: 'freemium',
    features: ['Translation', 'Language Learning', 'Cultural Context'],
    rating: 4.7,
    expertRated: false,
    logo: '/logos/foreigny.png',
    website: 'https://foreigny.ai',
    tags: ['language', 'translation', 'learning']
  },
  {
    id: 'roblox-gui-maker',
    name: 'Roblox GUI Maker',
    description: 'Free AI-assisted Roblox Studio GUI planner for ScreenGui layouts, HUD menus, and Lua UI starter code.',
    shortDescription: 'Roblox Studio GUI planner and Lua UI starter code',
    category: categories[11], // Technology & IT
    pricing: 'free',
    features: ['ScreenGui Planning', 'Lua UI Starter Code', 'Game UI Layouts'],
    rating: 4.6,
    expertRated: false,
    logo: '/logos/roblox-gui-maker.png',
    website: 'https://robloxguimaker.dev/',
    tags: ['roblox', 'lua', 'game-ui']
  }
];

export const allTools: Tool[] = [
  ...featuredTools,
  // Add more tools as needed
];

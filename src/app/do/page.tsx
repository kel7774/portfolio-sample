'use client';

import { useState } from 'react';

interface Category {
  title: string;
  emoji: string;
  items: string[];
}

const categories: Category[] = [
  {
    title: 'Project Management',
    emoji: '📊',
    items: [
      'Sprint Planning & Execution',
      'Resource Allocation',
      'Budget Management',
      'Risk Assessment & Mitigation',
      'Stakeholder Communication',
      'Project Documentation'
    ]
  },
  {
    title: 'Agile & Scrum',
    emoji: '🚀',
    items: [
      'Daily Standups Facilitation',
      'Sprint Retrospectives',
      'Backlog Grooming',
      'User Story Writing',
      'Velocity Tracking',
      'Team Coaching'
    ]
  },
  {
    title: 'Tools & Software',
    emoji: '🛠️',
    items: [
      'Jira & Confluence',
      'Microsoft Project',
      'Asana',
      'Trello',
      'Slack & Teams',
      'Miro & Figma'
    ]
  },
  {
    title: 'Leadership',
    emoji: '🌟',
    items: [
      'Team Building',
      'Conflict Resolution',
      'Mentoring & Coaching',
      'Performance Reviews',
      'Cross-functional Collaboration',
      'Change Management'
    ]
  },
  {
    title: 'Personal Interests',
    emoji: '🌈',
    items: [
      'International Travel',
      'Lap Swimming',
      'Cajun Cooking',
      'Dog Training',
      'Reading Non-fiction',
      'Photography'
    ]
  }
];

export default function Do() {
  const [openCategories, setOpenCategories] = useState<Set<number>>(new Set());

  const toggleCategory = (index: number) => {
    const newOpen = new Set(openCategories);
    if (newOpen.has(index)) {
      newOpen.delete(index);
    } else {
      newOpen.add(index);
    }
    setOpenCategories(newOpen);
  };

  return (
    <div className="min-h-screen py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-cabinet font-bold mb-4 text-center">
          What I <span className="text-frog-green">Do</span>
        </h1>
        <p className="text-center font-geist text-lg mb-12 opacity-80">
          Click on a category to explore more
        </p>

        <div className="space-y-4">
          {categories.map((category, index) => (
            <div key={category.title} className="rounded-xl overflow-hidden transition-theme" style={{ backgroundColor: 'var(--card-bg)' }}>
              <button
                onClick={() => toggleCategory(index)}
                className="w-full px-6 py-5 flex items-center justify-between hover:bg-frog-green/10 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{category.emoji}</span>
                  <h2 className="text-xl font-cabinet font-bold">{category.title}</h2>
                </div>
                <span
                  className={`text-2xl transition-transform duration-300 ${openCategories.has(index) ? 'rotate-180' : ''}`}
                >
                  ▼
                </span>
              </button>
              
              <div className={`accordion-content ${openCategories.has(index) ? 'open' : ''}`}>
                <ul className="px-6 pb-5 space-y-3">
                  {category.items.map((item, itemIndex) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 font-geist"
                      style={{
                        transitionDelay: `${itemIndex * 50}ms`
                      }}
                    >
                      <span className="w-2 h-2 rounded-full bg-frog-green flex-shrink-0"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

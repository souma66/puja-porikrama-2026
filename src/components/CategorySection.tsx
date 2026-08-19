import React from 'react';
import { CategoryId } from '../types';
import { Sparkles } from 'lucide-react';
import { toBengaliNumerals } from '../services/geoService';

interface CategorySectionProps {
  onSelectCategory: (categoryId: CategoryId) => void;
  pandalCounts: Record<CategoryId, number>;
}

export const CategorySection: React.FC<CategorySectionProps> = ({
  onSelectCategory,
  pandalCounts
}) => {
  const featuredCategories = [
    {
      id: 'best_theme' as CategoryId,
      name: 'সেরা থিম',
      icon: '🎨',
      description: 'অসাধারণ শিল্পকলা ও রূপায়ণ'
    },
    {
      id: 'best_traditional' as CategoryId,
      name: 'সেরা সাবেকিয়ানা',
      icon: '🏛️',
      description: 'একচালা ডাকের সাজ ও বনেদি ধারা'
    },
    {
      id: 'best_lighting' as CategoryId,
      name: 'সেরা আলোকসজ্জা',
      icon: '💡',
      description: 'চন্দননগরের মায়াবী আলোর রোশনাই'
    },
    {
      id: 'best_decor' as CategoryId,
      name: 'সেরা সাজসজ্জা',
      icon: '🌸',
      description: 'অভিনব হস্তশিল্প ও মণ্ডপশৈলী'
    },
    {
      id: 'best_concept' as CategoryId,
      name: 'সেরা ভাবনা',
      icon: '💭',
      description: 'সমাজসচেতন হৃদয়স্পর্শী বার্তা'
    },
    {
      id: 'award_winner' as CategoryId,
      name: 'পুরস্কারপ্রাপ্ত',
      icon: '👑',
      description: 'জুরি ও সেরার সেরা সম্মানজয়ী'
    }
  ];

  return (
    <section className="section-wrapper" style={{ background: 'var(--color-cream)' }}>
      <div className="app-container">
        {/* Section Header */}
        <div className="section-header">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#C2185B', fontWeight: '800', marginBottom: '0.5rem' }}>
            <Sparkles size={18} color="#C2185B" />
            <span>উৎসবের নানা রং ও শিল্পরূপ</span>
          </div>
          <h2 className="section-title">
            🌺 পুজোর নানা রূপ
          </h2>
          <p className="section-subtitle">
            “আপনার পছন্দের আঙ্গিক বেছে নিয়ে খুঁজে নিন সেই ঘরানার শ্রেষ্ঠ প্যান্ডেলগুলি”
          </p>
          <div className="section-alpana-divider" />
        </div>

        {/* Categories Grid */}
        <div className="categories-grid">
          {featuredCategories.map((cat) => (
            <div
              key={cat.id}
              id={`cat-card-${cat.id}`}
              className="category-card"
              onClick={() => onSelectCategory(cat.id)}
            >
              <div className="category-card-icon">{cat.icon}</div>
              <h3 className="category-card-title">{cat.name}</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '0.75rem', lineHeight: '1.4' }}>
                {cat.description}
              </p>
              <span className="category-card-count">
                {toBengaliNumerals(pandalCounts[cat.id] || 0)} টি প্যান্ডেল
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

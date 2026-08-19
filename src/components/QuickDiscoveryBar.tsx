import React, { useState } from 'react';
import { Search, MapPin, Flame, Trophy, ArrowRight } from 'lucide-react';

interface QuickDiscoveryBarProps {
  onSearch: (query: string) => void;
  onFindNearby: () => void;
  onSelectTrending: () => void;
  onNavigateLeaderboard: () => void;
}

export const QuickDiscoveryBar: React.FC<QuickDiscoveryBarProps> = ({
  onSearch,
  onFindNearby,
  onSelectTrending,
  onNavigateLeaderboard
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
    }
  };

  return (
    <section
      style={{
        background: '#FFFDF9',
        borderBottom: '1px solid var(--color-cream-border)',
        padding: '1.75rem 0'
      }}
    >
      <div className="app-container">
        <div
          style={{
            maxWidth: '860px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}
        >
          {/* Main Search Input Form */}
          <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                background: '#FFF',
                border: '2px solid var(--color-gold)',
                borderRadius: 'var(--radius-full)',
                padding: '0.4rem 0.6rem 0.4rem 1.35rem',
                boxShadow: '0 6px 20px rgba(74, 14, 23, 0.08)',
                transition: 'all 0.2s ease'
              }}
            >
              <Search
                size={22}
                color="var(--color-crimson)"
                style={{ marginRight: '0.65rem', flexShrink: 0 }}
              />
              <input
                id="quick-discovery-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="প্যান্ডেল, এলাকা বা থিম খুঁজুন..."
                style={{
                  border: 'none',
                  outline: 'none',
                  width: '100%',
                  fontFamily: 'var(--font-bengali-ui)',
                  fontSize: '1.08rem',
                  color: 'var(--color-text-primary)',
                  background: 'transparent'
                }}
              />
              <button
                type="submit"
                className="btn-hero-primary"
                style={{
                  padding: '0.55rem 1.35rem',
                  fontSize: '0.92rem',
                  borderRadius: 'var(--radius-full)',
                  flexShrink: 0,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <span>খুঁজুন</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </form>

          {/* Quick Action Pills */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '0.65rem'
            }}
          >
            <span
              style={{
                fontSize: '0.88rem',
                color: 'var(--color-text-secondary)',
                fontWeight: 700,
                marginRight: '0.25rem'
              }}
            >
              ঝটপট এক্সপ্লোর:
            </span>

            {/* 📍 কাছাকাছি পুজো */}
            <button
              id="pill-quick-nearby"
              onClick={onFindNearby}
              style={{
                background: '#FFF',
                border: '1px solid var(--color-cream-border)',
                color: 'var(--color-burgundy)',
                padding: '0.35rem 0.95rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.88rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                cursor: 'pointer',
                boxShadow: 'var(--shadow-sm)',
                transition: 'all 0.15s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-gold)';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-cream-border)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <MapPin size={15} color="var(--color-crimson)" />
              <span>📍 কাছাকাছি পুজো</span>
            </button>

            {/* 🔥 ট্রেন্ডিং */}
            <button
              id="pill-quick-trending"
              onClick={onSelectTrending}
              style={{
                background: '#FFF',
                border: '1px solid var(--color-cream-border)',
                color: 'var(--color-burgundy)',
                padding: '0.35rem 0.95rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.88rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                cursor: 'pointer',
                boxShadow: 'var(--shadow-sm)',
                transition: 'all 0.15s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-gold)';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-cream-border)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <Flame size={15} color="#D84315" />
              <span>🔥 ট্রেন্ডিং</span>
            </button>

            {/* 🏆 সেরার সেরা */}
            <button
              id="pill-quick-best"
              onClick={onNavigateLeaderboard}
              style={{
                background: '#FFF',
                border: '1px solid var(--color-cream-border)',
                color: 'var(--color-burgundy)',
                padding: '0.35rem 0.95rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.88rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                cursor: 'pointer',
                boxShadow: 'var(--shadow-sm)',
                transition: 'all 0.15s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-gold)';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-cream-border)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <Trophy size={15} color="#B8860B" />
              <span>🏆 সেরার সেরা</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

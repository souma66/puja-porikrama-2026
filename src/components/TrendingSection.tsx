import React from 'react';
import { Pandal } from '../types';
import { PandalCard } from './PandalCard';
import { Flame, ArrowRight } from 'lucide-react';

interface TrendingSectionProps {
  pandals: Pandal[];
  userVotedIds: string[];
  onViewDetails: (pandal: Pandal) => void;
  onVote: (pandal: Pandal) => void;
  onShare: (pandal: Pandal) => void;
  onViewAll: () => void;
}

export const TrendingSection: React.FC<TrendingSectionProps> = ({
  pandals,
  userVotedIds,
  onViewDetails,
  onVote,
  onShare,
  onViewAll
}) => {
  // Dynamically filter trending pandals from database
  const trendingPandals = pandals.filter((p) => Boolean(p.trending)).slice(0, 6);

  // If there are no Trending pandals in the database, hide the section completely
  if (trendingPandals.length === 0) {
    return null;
  }

  return (
    <section className="section-wrapper" style={{ background: 'var(--color-cream)' }}>
      <div className="app-container">
        {/* Section Header */}
        <div className="section-header">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#E65100', fontWeight: '800', marginBottom: '0.5rem' }}>
            <Flame size={20} fill="#E65100" />
            <span>লাইভ আপডেট ও দর্শনার্থীর ঢল</span>
          </div>
          <h2 className="section-title">
            🔥 এখন যেসব পুজোয় ভিড় জমছে
          </h2>
          <p className="section-subtitle">
            “দর্শনার্থীদের নজরে থাকা প্যান্ডেলগুলি।”
          </p>
          <div className="section-alpana-divider" />
        </div>

        {/* Cards Grid */}
        <div className="pandal-grid">
          {trendingPandals.map((pandal) => (
            <PandalCard
              key={pandal.id}
              pandal={pandal}
              hasVoted={userVotedIds.includes(pandal.id)}
              onViewDetails={onViewDetails}
              onVote={onVote}
              onShare={onShare}
            />
          ))}
        </div>

        {/* View All Button */}
        <div style={{ textAlign: 'center', marginTop: '2.75rem' }}>
          <button
            id="btn-see-more-trending"
            className="btn-card-details"
            style={{
              padding: '0.85rem 2rem',
              fontSize: '1.05rem',
              borderRadius: 'var(--radius-full)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: '#FFF',
              border: '2px solid var(--color-gold)'
            }}
            onClick={onViewAll}
          >
            <span>সব ট্রেন্ডিং পুজো দেখুন</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

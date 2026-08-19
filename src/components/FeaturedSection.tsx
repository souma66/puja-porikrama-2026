import React from 'react';
import { Pandal } from '../types';
import { PandalCard } from './PandalCard';
import { Sparkles, ArrowRight } from 'lucide-react';

interface FeaturedSectionProps {
  pandals: Pandal[];
  userVotedIds: string[];
  onViewDetails: (pandal: Pandal) => void;
  onVote: (pandal: Pandal) => void;
  onShare: (pandal: Pandal) => void;
  onViewAll: () => void;
}

export const FeaturedSection: React.FC<FeaturedSectionProps> = ({
  pandals,
  userVotedIds,
  onViewDetails,
  onVote,
  onShare,
  onViewAll
}) => {
  // Dynamically filter featured pandals from database
  const featuredPandals = pandals.filter((p) => Boolean(p.featured)).slice(0, 6);

  // If there are no Featured pandals in the database, hide the section completely
  if (featuredPandals.length === 0) {
    return null;
  }

  return (
    <section className="section-wrapper" style={{ background: '#FFFDF9' }}>
      <div className="app-container">
        {/* Section Header */}
        <div className="section-header">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: '#B8860B',
              fontWeight: '800',
              marginBottom: '0.5rem'
            }}
          >
            <Sparkles size={20} fill="#D4AF37" color="#B8860B" />
            <span>বিশেষ কিউরেটেড নির্বাচন ২০২৬</span>
          </div>
          <h2 className="section-title">
            ✨ বিশেষভাবে নির্বাচিত পুজো
          </h2>
          <p className="section-subtitle">
            “এই পুজোগুলিকে বিশেষভাবে তুলে ধরা হয়েছে।”
          </p>
          <div className="section-alpana-divider" />
        </div>

        {/* Cards Grid */}
        <div className="pandal-grid">
          {featuredPandals.map((pandal) => (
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
            id="btn-see-more-featured"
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
            <span>সব নির্বাচিত পুজো দেখুন</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

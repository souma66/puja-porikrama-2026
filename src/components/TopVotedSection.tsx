import React from 'react';
import { Pandal } from '../types';
import { PandalCard } from './PandalCard';
import { Trophy, ArrowRight } from 'lucide-react';

interface TopVotedSectionProps {
  pandals: Pandal[];
  userVotedIds: string[];
  onViewDetails: (pandal: Pandal) => void;
  onVote: (pandal: Pandal) => void;
  onShare: (pandal: Pandal) => void;
  onViewLeaderboard: () => void;
}

export const TopVotedSection: React.FC<TopVotedSectionProps> = ({
  pandals,
  userVotedIds,
  onViewDetails,
  onVote,
  onShare,
  onViewLeaderboard
}) => {
  // Sort purely by real database vote count descending (highest first)
  const topVotedPandals = [...pandals]
    .sort((a, b) => (b.voteCount || 0) - (a.voteCount || 0))
    .slice(0, 6);

  if (topVotedPandals.length === 0) {
    return null;
  }

  return (
    <section className="section-wrapper" style={{ background: '#FFFDF9', borderTop: '1px solid var(--color-cream-border)', borderBottom: '1px solid var(--color-cream-border)' }}>
      <div className="app-container">
        {/* Section Header */}
        <div className="section-header">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#D4AF37', fontWeight: '800', marginBottom: '0.5rem' }}>
            <Trophy size={20} color="#D4AF37" />
            <span>লাইভ জনমত ও গণভোট ২০২৬</span>
          </div>
          <h2 className="section-title">
            🏆 জনতার পছন্দের সেরা পুজো
          </h2>
          <p className="section-subtitle">
            “আপনাদের ভোটেই তৈরি হচ্ছে সেরার তালিকা।”
          </p>
          <div className="section-alpana-divider" />
        </div>

        {/* Top Voted Cards Grid */}
        <div className="pandal-grid">
          {topVotedPandals.map((pandal, idx) => (
            <div key={pandal.id} style={{ position: 'relative' }}>
              {/* Dynamic Calculated Ranking Badges for Top 3 */}
              {idx < 3 && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '1.25rem',
                    zIndex: 10,
                    background:
                      idx === 0
                        ? 'linear-gradient(135deg, #FFE082, #D4AF37)'
                        : idx === 1
                        ? 'linear-gradient(135deg, #E2E8F0, #A0AEC0)'
                        : 'linear-gradient(135deg, #FBD38D, #CD7F32)',
                    color: idx === 0 ? '#422D00' : idx === 1 ? '#2D3748' : '#7B341E',
                    fontWeight: 900,
                    padding: '0.25rem 0.85rem',
                    borderRadius: 'var(--radius-full)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.85rem'
                  }}
                >
                  <span>{idx === 0 ? '🥇 #1 ১ম স্থান' : idx === 1 ? '🥈 #2 ২য় স্থান' : '🥉 #3 ৩য় স্থান'}</span>
                </div>
              )}
              <PandalCard
                pandal={pandal}
                hasVoted={userVotedIds.includes(pandal.id)}
                onViewDetails={onViewDetails}
                onVote={onVote}
                onShare={onShare}
              />
            </div>
          ))}
        </div>

        {/* View Full Leaderboard CTA Button */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <button
            id="btn-see-full-leaderboard"
            className="btn-hero-primary"
            style={{
              display: 'inline-flex',
              padding: '0.85rem 2.25rem',
              fontSize: '1.05rem',
              margin: '0 auto',
              alignItems: 'center',
              gap: '0.5rem'
            }}
            onClick={onViewLeaderboard}
          >
            <Trophy size={18} />
            <span>সবাইকে দেখুন →</span>
          </button>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Trophy, ArrowRight, Sparkles } from 'lucide-react';

interface LeaderboardBannerProps {
  onNavigateLeaderboard: () => void;
}

export const LeaderboardBanner: React.FC<LeaderboardBannerProps> = ({ onNavigateLeaderboard }) => {
  return (
    <section className="section-wrapper" style={{ padding: '2.5rem 0', background: 'var(--color-cream)' }}>
      <div className="app-container">
        <div
          style={{
            background: 'linear-gradient(135deg, #4A0E17 0%, #2A060C 100%)',
            border: '2px solid var(--color-gold)',
            borderRadius: 'var(--radius-xl)',
            padding: '3rem 2rem',
            textAlign: 'center',
            color: '#FFF',
            boxShadow: '0 12px 36px rgba(74, 14, 23, 0.25)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Background Decorative Accents */}
          <div
            style={{
              position: 'absolute',
              top: '-20px',
              right: '-20px',
              fontSize: '6rem',
              opacity: 0.08,
              pointerEvents: 'none'
            }}
          >
            🏆
          </div>

          <div style={{ position: 'relative', zIndex: 2, maxWidth: '680px', margin: '0 auto' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                color: '#FFE082',
                fontWeight: 800,
                fontSize: '0.9rem',
                marginBottom: '0.75rem',
                background: 'rgba(212, 175, 55, 0.2)',
                padding: '0.25rem 0.85rem',
                borderRadius: 'var(--radius-full)',
                border: '1px solid rgba(212, 175, 55, 0.4)'
              }}
            >
              <Sparkles size={16} color="#FFE082" />
              <span>লাইভ গণভোট ও ক্রমতালিকা</span>
            </div>

            <h2
              className="font-bengali-title"
              style={{
                fontSize: '2.4rem',
                color: '#FFF',
                marginBottom: '1rem',
                lineHeight: '1.3'
              }}
            >
              কে এগিয়ে? কে হতে চলেছে এবারের সেরা?
            </h2>

            <p
              style={{
                color: '#F4E29F',
                fontSize: '1.1rem',
                marginBottom: '2rem',
                lineHeight: '1.6'
              }}
            >
              হাজারো মানুষের ভোটে প্রতি মুহূর্তে বদলাচ্ছে কলকাতার সেরা পুজো মণ্ডপের অবস্থান। এখনই দেখুন লাইভ লিডারবোর্ড!
            </p>

            <button
              id="btn-banner-leaderboard"
              className="btn-hero-primary"
              style={{
                display: 'inline-flex',
                padding: '0.9rem 2.25rem',
                fontSize: '1.1rem',
                margin: '0 auto',
                alignItems: 'center',
                gap: '0.6rem',
                borderRadius: 'var(--radius-full)'
              }}
              onClick={onNavigateLeaderboard}
            >
              <Trophy size={20} />
              <span>🏆 লিডারবোর্ড দেখুন</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

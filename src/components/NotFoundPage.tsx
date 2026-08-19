import React from 'react';
import { Compass, Home, ArrowLeft } from 'lucide-react';

interface NotFoundPageProps {
  onNavigateHome: () => void;
  onNavigatePandals: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  onNavigateHome,
  onNavigatePandals
}) => {
  return (
    <div
      style={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3rem 1.5rem',
        textAlign: 'center'
      }}
    >
      <div
        style={{
          maxWidth: '560px',
          margin: '0 auto',
          background: '#FFF',
          border: '2px solid var(--color-gold)',
          borderRadius: 'var(--radius-xl)',
          padding: '3.5rem 2rem',
          boxShadow: 'var(--shadow-lg)'
        }}
      >
        <div
          style={{
            fontSize: '5rem',
            lineHeight: 1,
            marginBottom: '1rem',
            filter: 'drop-shadow(0 4px 12px rgba(74, 14, 23, 0.2))'
          }}
        >
          🪔
        </div>

        <div
          style={{
            display: 'inline-block',
            background: 'var(--color-cream-muted)',
            border: '1px solid var(--color-cream-border)',
            color: 'var(--color-burgundy)',
            padding: '0.35rem 1rem',
            borderRadius: 'var(--radius-full)',
            fontWeight: 800,
            fontSize: '0.9rem',
            marginBottom: '1.25rem'
          }}
        >
          ত্রুটি ৪০৪ • পৃষ্ঠা পাওয়া যায়নি
        </div>

        <h1
          className="font-bengali-title"
          style={{
            fontSize: '2.2rem',
            color: 'var(--color-burgundy)',
            marginBottom: '0.85rem',
            lineHeight: 1.3
          }}
        >
          এই পৃষ্ঠাটি খুঁজে পাওয়া যায়নি।
        </h1>

        <p
          style={{
            color: 'var(--color-text-secondary)',
            fontSize: '1.05rem',
            lineHeight: 1.6,
            marginBottom: '2.5rem'
          }}
        >
          আপনি যে ওয়েব ঠিকানাটিতে প্রবেশের চেষ্টা করছেন তা সম্ভবত পরিবর্তিত হয়েছে অথবা বিদ্যমান নেই।
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            justifyContent: 'center'
          }}
        >
          <button
            id="btn-404-home"
            className="btn-hero-primary"
            onClick={onNavigateHome}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.75rem',
              fontSize: '1rem',
              borderRadius: 'var(--radius-full)'
            }}
          >
            <Home size={18} />
            <span>হোমে ফিরে যান</span>
          </button>

          <button
            id="btn-404-pandals"
            className="btn-card-details"
            onClick={onNavigatePandals}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.5rem',
              fontSize: '1rem',
              borderRadius: 'var(--radius-full)',
              background: '#FFF',
              border: '1.5px solid var(--color-gold)'
            }}
          >
            <Compass size={18} />
            <span>প্যান্ডেল ঘুরে দেখুন</span>
          </button>
        </div>
      </div>
    </div>
  );
};

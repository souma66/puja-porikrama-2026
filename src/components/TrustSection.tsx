import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

export const TrustSection: React.FC = () => {
  return (
    <section className="section-wrapper" style={{ padding: '3.5rem 0', background: '#FFFDF9' }}>
      <div className="app-container">
        <div
          style={{
            maxWidth: '820px',
            margin: '0 auto',
            background: '#FFF',
            border: '1.5px solid var(--color-gold)',
            borderRadius: 'var(--radius-xl)',
            padding: '2.25rem 2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem',
            boxShadow: 'var(--shadow-sm)',
            flexWrap: 'wrap'
          }}
        >
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: 'var(--radius-lg)',
              background: 'linear-gradient(135deg, #4A0E17 0%, #2A060C 100%)',
              color: '#FFE082',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 4px 14px rgba(74, 14, 23, 0.2)'
            }}
          >
            <ShieldCheck size={34} />
          </div>

          <div style={{ flex: '1', minWidth: '260px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.35rem' }}>
              <h3
                className="font-bengali-title"
                style={{ fontSize: '1.45rem', color: 'var(--color-burgundy)', margin: 0 }}
              >
                🛡️ ভোট সম্পর্কে
              </h3>
            </div>

            <p
              style={{
                color: 'var(--color-text-secondary)',
                fontSize: '1.05rem',
                lineHeight: '1.6',
                margin: 0
              }}
            >
              একটি অ্যাকাউন্ট থেকে একই প্যান্ডেলে একবার ভোট দেওয়া যায়। সেরার তালিকা প্রকৃত ভোটের ভিত্তিতে তৈরি হয়।
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Search, BookOpen, Heart, Sparkles } from 'lucide-react';

export const HowVotingWorks: React.FC = () => {
  const steps = [
    {
      num: '১',
      title: 'প্যান্ডেল খুঁজুন',
      desc: 'আপনার পছন্দের পুজো আবিষ্কার করুন।',
      icon: Search,
      badgeColor: '#D4AF37'
    },
    {
      num: '২',
      title: 'প্যান্ডেলের গল্প জানুন',
      desc: 'থিম, ছবি ও লোকেশন দেখুন।',
      icon: BookOpen,
      badgeColor: '#A81C28'
    },
    {
      num: '৩',
      title: 'ভোট দিন ❤️',
      desc: 'আপনার পছন্দকে সেরার তালিকায় এগিয়ে দিন।',
      icon: Heart,
      badgeColor: '#2E7D32'
    }
  ];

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
              color: 'var(--color-crimson)',
              fontWeight: '800',
              marginBottom: '0.5rem'
            }}
          >
            <Sparkles size={18} />
            <span>সহজ ও স্বচ্ছ প্রক্রিয়া</span>
          </div>
          <h2 className="section-title">
            কীভাবে ভোট দেবেন?
          </h2>
          <p className="section-subtitle">
            “তিনটি সহজ ধাপে অংশ নিন শারদীয়া ২০২৬ এর সেরা পুজো নির্বাচনে”
          </p>
          <div className="section-alpana-divider" />
        </div>

        {/* Steps Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.75rem',
            maxWidth: '1000px',
            margin: '0 auto'
          }}
        >
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                style={{
                  background: '#FFF',
                  border: '1.5px solid var(--color-cream-border)',
                  borderRadius: 'var(--radius-xl)',
                  padding: '2.25rem 1.75rem',
                  textAlign: 'center',
                  boxShadow: 'var(--shadow-sm)',
                  position: 'relative',
                  transition: 'all 0.25s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-gold)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-cream-border)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                }}
              >
                {/* Step Number Circle */}
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    margin: '0 auto 1.25rem',
                    background: 'linear-gradient(135deg, #4A0E17 0%, #2A060C 100%)',
                    border: '2px solid var(--color-gold)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFE082',
                    fontFamily: 'var(--font-bengali-title)',
                    fontSize: '1.6rem',
                    fontWeight: 900,
                    boxShadow: '0 4px 12px rgba(74, 14, 23, 0.2)'
                  }}
                >
                  {step.num}
                </div>

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    background: 'var(--color-cream-muted)',
                    color: step.badgeColor,
                    marginBottom: '1rem'
                  }}
                >
                  <Icon size={20} />
                </div>

                <h3
                  className="font-bengali-title"
                  style={{
                    fontSize: '1.35rem',
                    color: 'var(--color-burgundy)',
                    marginBottom: '0.5rem'
                  }}
                >
                  {step.title}
                </h3>

                <p
                  style={{
                    color: 'var(--color-text-secondary)',
                    fontSize: '0.98rem',
                    lineHeight: '1.5',
                    margin: 0
                  }}
                >
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

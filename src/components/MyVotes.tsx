import React from 'react';
import { Pandal, User } from '../types';
import { Compass, CheckCircle2, Share2, LogIn, MapPin } from 'lucide-react';
import { toBengaliNumerals } from '../services/geoService';

interface MyVotesProps {
  currentUser: User | null;
  votedItems: { pandal: Pandal; voteDate: string }[];
  onViewDetails: (pandal: Pandal) => void;
  onExploreMore: () => void;
  onShareBallot: () => void;
  onNavigateLogin: () => void;
}

export const MyVotes: React.FC<MyVotesProps> = ({
  currentUser,
  votedItems,
  onViewDetails,
  onExploreMore,
  onShareBallot,
  onNavigateLogin
}) => {
  // If not logged in
  if (!currentUser) {
    return (
      <div className="section-wrapper" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', paddingTop: '3rem' }}>
        <div className="app-container" style={{ textAlign: 'center', width: '100%', maxWidth: '520px' }}>
          <div
            style={{
              background: '#FFF',
              border: '2px solid var(--color-gold)',
              borderRadius: 'var(--radius-xl)',
              padding: '3rem 2rem',
              boxShadow: 'var(--shadow-md)'
            }}
          >
            <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>❤️</div>
            <h1 className="font-bengali-title" style={{ fontSize: '2rem', color: 'var(--color-burgundy)', marginBottom: '0.5rem' }}>
              আমার ভোট
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem', fontSize: '1rem' }}>
              আপনার পছন্দের ভোটিং তালিকা দেখতে এবং নতুন ভোট দিতে অনুগ্রহ করে লগ ইন করুন।
            </p>
            <button
              id="btn-myvotes-login-cta"
              className="btn-hero-primary"
              style={{ display: 'inline-flex', padding: '0.85rem 2rem' }}
              onClick={onNavigateLogin}
            >
              <LogIn size={18} />
              <span>লগ ইন করুন</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="section-wrapper" style={{ paddingTop: '2.5rem' }}>
      <div className="app-container">
        {/* Header Title */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h1 className="font-bengali-title" style={{ fontSize: '2.4rem', color: 'var(--color-burgundy)', marginBottom: '0.4rem' }}>
            ❤️ আমার ভোট
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.05rem' }}>
            আপনার প্রদত্ত সকল ভোটের তালিকা ও বিস্তারিত বিবরণ
          </p>
        </div>

        {/* Voter Profile Banner */}
        <div
          style={{
            background: 'linear-gradient(135deg, #4A0E17 0%, #2D0810 100%)',
            border: '2px solid var(--color-gold)',
            borderRadius: 'var(--radius-xl)',
            padding: '2rem 1.5rem',
            color: '#FFF',
            marginBottom: '2.5rem',
            boxShadow: 'var(--shadow-lg)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              style={{
                width: '68px',
                height: '68px',
                borderRadius: '50%',
                border: '3px solid var(--color-gold)',
                objectFit: 'cover',
                background: '#FFF'
              }}
            />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                <span
                  style={{
                    background: 'rgba(212, 175, 55, 0.2)',
                    color: '#FFE082',
                    border: '1px solid var(--color-gold)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    padding: '0.15rem 0.65rem',
                    borderRadius: 'var(--radius-full)'
                  }}
                >
                  স্বীকৃত ভোটার ২০২৬
                </span>
              </div>
              <h2 className="font-bengali-title" style={{ fontSize: '1.6rem', color: '#FFF' }}>
                {currentUser.name}
              </h2>
              <p style={{ color: '#F4E29F', fontSize: '0.88rem' }}>
                {currentUser.email}
              </p>
            </div>
          </div>

          {/* Voting Count Summary Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div
              style={{
                background: 'rgba(0,0,0,0.4)',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                padding: '0.75rem 1.25rem',
                borderRadius: 'var(--radius-lg)',
                textAlign: 'center'
              }}
            >
              <div
                className="font-bengali-title"
                style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--color-gold-light)', lineHeight: '1.1' }}
              >
                ❤️ {toBengaliNumerals(votedItems.length)}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#F8ECEE' }}>আপনার প্রদত্ত ভোট</div>
            </div>

            {votedItems.length > 0 && (
              <button
                id="btn-share-voter-card"
                className="btn-hero-primary"
                style={{ padding: '0.65rem 1rem', fontSize: '0.9rem' }}
                onClick={onShareBallot}
              >
                <Share2 size={15} />
                <span>কার্ড শেয়ার</span>
              </button>
            )}
          </div>
        </div>

        {/* List of Voted Pandals */}
        {votedItems.length > 0 ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '1.25rem'
            }}
          >
            {votedItems.map(({ pandal, voteDate }, idx) => (
              <div
                key={pandal.id || idx}
                style={{
                  background: '#FFF',
                  border: '1.5px solid var(--color-cream-border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.25rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <img
                    src={pandal.heroImage}
                    alt={pandal.name}
                    style={{
                      width: '72px',
                      height: '72px',
                      borderRadius: 'var(--radius-md)',
                      objectFit: 'cover',
                      border: '2px solid var(--color-gold)'
                    }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/pandals/sreebhumi.jpg';
                    }}
                  />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                      <span
                        style={{
                          background: '#E8F5E9',
                          color: '#2E7D32',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          padding: '0.15rem 0.5rem',
                          borderRadius: 'var(--radius-full)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '3px'
                        }}
                      >
                        <CheckCircle2 size={12} /> ভোট লিপিবদ্ধ
                      </span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)' }}>
                        {new Date(voteDate).toLocaleDateString('bn-BD', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </span>
                    </div>

                    <h3
                      className="font-bengali-title"
                      style={{ fontSize: '1.25rem', color: 'var(--color-burgundy)', cursor: 'pointer' }}
                      onClick={() => onViewDetails(pandal)}
                    >
                      {pandal.name}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <MapPin size={13} color="var(--color-crimson)" />
                      <span>{pandal.area}</span>
                      <span>•</span>
                      <span>{pandal.theme}</span>
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <button
                    className="btn-card-details"
                    style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                    onClick={() => onViewDetails(pandal)}
                  >
                    বিস্তারিত দেখুন
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div
            style={{
              textAlign: 'center',
              padding: '4rem 1.5rem',
              background: '#FFF',
              borderRadius: 'var(--radius-xl)',
              border: '2px dashed var(--color-cream-border)'
            }}
          >
            <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🪔</div>
            <h2 className="font-bengali-title" style={{ fontSize: '1.6rem', color: 'var(--color-burgundy)', marginBottom: '0.5rem' }}>
              আপনি এখনও কোনো পুজোকে ভোট দেননি।
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', maxWidth: '480px', margin: '0 auto 1.5rem', fontSize: '1rem' }}>
              শহরের সেরা সেরা সব প্যান্ডেল ঘুরে দেখুন এবং আপনার পছন্দের মণ্ডপটিকে সেরার তালিকায় শীর্ষে পৌঁছে দিতে ভোট দিন।
            </p>
            <button
              id="btn-myvotes-explore-pandals"
              className="btn-hero-primary"
              style={{ display: 'inline-flex' }}
              onClick={onExploreMore}
            >
              <Compass size={18} />
              <span>প্যান্ডেল ঘুরে দেখুন</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

import React from 'react';
import { User, Pandal } from '../types';
import { LogOut, Heart, User as UserIcon, Calendar, Compass, ShieldCheck, Mail } from 'lucide-react';
import { toBengaliNumerals } from '../services/geoService';

interface UserProfilePageProps {
  currentUser: User | null;
  votedPandalsCount: number;
  onLogout: () => void;
  onNavigateMyVotes: () => void;
  onNavigatePandals: () => void;
  onNavigateLogin: () => void;
}

export const UserProfilePage: React.FC<UserProfilePageProps> = ({
  currentUser,
  votedPandalsCount,
  onLogout,
  onNavigateMyVotes,
  onNavigatePandals,
  onNavigateLogin
}) => {
  if (!currentUser) {
    return (
      <div className="section-wrapper" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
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
            <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>👤</div>
            <h2 className="font-bengali-title" style={{ fontSize: '1.8rem', color: 'var(--color-burgundy)', marginBottom: '0.5rem' }}>
              প্রোফাইল দেখতে লগ ইন করুন
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem', fontSize: '1rem' }}>
              আপনার ভোটিং হিস্ট্রি ও প্রোফাইল বিবরণী পরিচালনা করতে অ্যাকাউন্টে প্রবেশ করুন।
            </p>
            <button
              id="btn-profile-login-redirect"
              className="btn-hero-primary"
              style={{ display: 'inline-flex', padding: '0.85rem 2rem' }}
              onClick={onNavigateLogin}
            >
              <span>লগ ইন করুন</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="section-wrapper" style={{ paddingTop: '2.5rem' }}>
      <div className="app-container" style={{ maxWidth: '780px' }}>
        {/* Profile Card */}
        <div
          style={{
            background: '#FFF',
            border: '2px solid var(--color-gold)',
            borderRadius: 'var(--radius-xl)',
            padding: '2.5rem 2rem',
            boxShadow: 'var(--shadow-lg)',
            marginBottom: '2rem',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Top Decorative Banner */}
          <div
            style={{
              height: '100px',
              background: 'linear-gradient(135deg, #4A0E17 0%, #2A060C 100%)',
              margin: '-2.5rem -2rem 0 -2rem',
              borderBottom: '2px solid var(--color-gold)',
              position: 'relative'
            }}
          />

          {/* Avatar and Main Info Row */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '1.5rem',
              marginTop: '-45px',
              marginBottom: '2rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1.25rem', flexWrap: 'wrap' }}>
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                style={{
                  width: '96px',
                  height: '96px',
                  borderRadius: '50%',
                  border: '4px solid #FFF',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.25)',
                  background: '#FFF',
                  objectFit: 'cover'
                }}
              />
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.2rem' }}>
                  <span
                    style={{
                      background: 'rgba(212, 175, 55, 0.15)',
                      color: 'var(--color-burgundy)',
                      border: '1px solid var(--color-gold)',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      padding: '0.2rem 0.65rem',
                      borderRadius: 'var(--radius-full)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <ShieldCheck size={13} color="var(--color-crimson)" /> স্বীকৃত ভোটার ২০২৬
                  </span>
                </div>
                <h1 className="font-bengali-title" style={{ fontSize: '2rem', color: 'var(--color-burgundy)' }}>
                  {currentUser.name}
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
                  <Mail size={15} />
                  <span>{currentUser.email}</span>
                </div>
              </div>
            </div>

            {/* Logout Button */}
            <button
              id="btn-profile-logout"
              onClick={onLogout}
              className="btn-card-details"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                borderColor: '#FFCDD2',
                color: '#C62828',
                background: '#FFEBEE',
                fontWeight: 700,
                padding: '0.6rem 1.25rem'
              }}
            >
              <LogOut size={16} />
              <span>লগ আউট</span>
            </button>
          </div>

          {/* Voting Activity Statistics Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1.25rem',
              marginBottom: '2rem'
            }}
          >
            {/* Voted Pandals Stat Card */}
            <div
              style={{
                background: 'var(--color-cream-muted)',
                border: '1.5px solid var(--color-cream-border)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.25rem',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', fontWeight: 600, marginBottom: '0.25rem' }}>
                আপনার প্রদত্ত ভোট
              </div>
              <div
                className="font-bengali-title"
                style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--color-crimson)', lineHeight: '1.2' }}
              >
                ❤️ {toBengaliNumerals(votedPandalsCount)}
              </div>
              <button
                onClick={onNavigateMyVotes}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-burgundy)',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  marginTop: '0.4rem'
                }}
              >
                ভোটের তালিকা দেখুন →
              </button>
            </div>

            {/* Registration Date Stat Card */}
            <div
              style={{
                background: 'var(--color-cream-muted)',
                border: '1.5px solid var(--color-cream-border)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.25rem',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', fontWeight: 600, marginBottom: '0.25rem' }}>
                অ্যাকাউন্ট স্ট্যাটাস
              </div>
              <div
                className="font-bengali-title"
                style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-burgundy)', marginTop: '0.4rem' }}
              >
                সক্রিয় ও সুরক্ষিত ✅
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginTop: '0.4rem' }}>
                শারদীয়া দুর্গোৎসব ২০২৬
              </div>
            </div>
          </div>

          {/* Quick Action Navigation Buttons */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              className="btn-hero-primary"
              style={{ display: 'inline-flex', padding: '0.75rem 1.5rem', fontSize: '0.95rem' }}
              onClick={onNavigatePandals}
            >
              <Compass size={18} />
              <span>প্যান্ডেল ঘুরে ভোট দিন</span>
            </button>

            <button
              className="btn-card-details"
              style={{ padding: '0.75rem 1.5rem', fontSize: '0.95rem' }}
              onClick={onNavigateMyVotes}
            >
              <Heart size={18} color="var(--color-crimson)" />
              <span>আমার পছন্দের তালিকা</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { ShieldAlert, ArrowLeft, Home, LogIn } from 'lucide-react';

interface AdminAccessDeniedProps {
  onNavigateHome: () => void;
  onNavigateLogin: () => void;
  isLoggedIn: boolean;
}

export const AdminAccessDenied: React.FC<AdminAccessDeniedProps> = ({
  onNavigateHome,
  onNavigateLogin,
  isLoggedIn
}) => {
  return (
    <div className="section-wrapper" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="app-container" style={{ maxWidth: '560px', width: '100%', textAlign: 'center' }}>
        <div
          style={{
            background: '#FFF',
            border: '2px solid #EF5350',
            borderRadius: 'var(--radius-xl)',
            padding: '3.5rem 2rem',
            boxShadow: 'var(--shadow-xl)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Top Danger Accent */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '6px',
              background: 'linear-gradient(90deg, #D32F2F, #FF5252)'
            }}
          />

          <div
            style={{
              width: '84px',
              height: '84px',
              borderRadius: '50%',
              background: '#FFEBEE',
              color: '#C62828',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem',
              boxShadow: '0 4px 14px rgba(211, 47, 47, 0.2)'
            }}
          >
            <ShieldAlert size={44} />
          </div>

          <h1
            className="font-bengali-title"
            style={{ fontSize: '2rem', color: '#C62828', marginBottom: '0.75rem', lineHeight: '1.2' }}
          >
            এই পৃষ্ঠায় প্রবেশের অনুমতি আপনার নেই।
          </h1>

          <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.05rem', lineHeight: '1.6', marginBottom: '2rem' }}>
            এডমিন ড্যাশবোর্ডটি শুধুমাত্র অনুমোদিত প্রশাসকদের জন্য সংরক্ষিত। অনুগ্রহ করে আপনার অনুমোদিত এডমিন অ্যাকাউন্ট দিয়ে লগ ইন করুন অথবা মূল ওয়েবসাইটে ফিরে যান।
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              id="btn-access-denied-home"
              className="btn-hero-primary"
              style={{ display: 'inline-flex', padding: '0.85rem 1.75rem', fontSize: '1rem' }}
              onClick={onNavigateHome}
            >
              <Home size={18} />
              <span>মূল ওয়েবসাইটে ফিরে যান</span>
            </button>

            {!isLoggedIn && (
              <button
                id="btn-access-denied-login"
                className="btn-card-details"
                style={{ padding: '0.85rem 1.75rem', fontSize: '1rem' }}
                onClick={onNavigateLogin}
              >
                <LogIn size={18} />
                <span>এডমিন লগ ইন</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

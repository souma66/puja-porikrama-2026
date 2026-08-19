import React from 'react';
import { X, Lock, Heart, ArrowRight } from 'lucide-react';
import { Pandal } from '../types';

interface LoginPromptModalProps {
  pandal: Pandal | null;
  onLogin: () => void;
  onSignup: () => void;
  onClose: () => void;
}

export const LoginPromptModal: React.FC<LoginPromptModalProps> = ({
  pandal,
  onLogin,
  onSignup,
  onClose
}) => {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content-card"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '480px', padding: '2.25rem 2rem', textAlign: 'center' }}
      >
        <button className="modal-close-btn" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        {/* Icon & Heading */}
        <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🪔</div>
        <h2
          className="font-bengali-title"
          style={{ fontSize: '1.85rem', color: 'var(--color-burgundy)', marginBottom: '0.4rem' }}
        >
          ভোট দিতে আগে লগ ইন করুন
        </h2>

        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.98rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
          {pandal ? (
            <span>
              <strong>“{pandal.name}”</strong> কে ভোট দিতে এবং আপনার পছন্দের তালিকায় যোগ করতে অনুগ্রহ করে আপনার অ্যাকাউন্টে লগ ইন করুন।
            </span>
          ) : (
            'আপনার অমূল্য ভোটটি সুরক্ষিত রাখতে এবং আপনার প্রোফাইলে সংরক্ষণ করতে অনুগ্রহ করে লগ ইন করুন।'
          )}
        </p>

        {/* Login CTA Button */}
        <button
          id="btn-modal-login-cta"
          className="btn-hero-primary"
          style={{ width: '100%', padding: '0.85rem', fontSize: '1.05rem', justifyContent: 'center', marginBottom: '1rem' }}
          onClick={onLogin}
        >
          <Lock size={18} />
          <span>লগ ইন করুন</span>
        </button>

        {/* Signup Link */}
        <div style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--color-cream-border)' }}>
          <p style={{ fontSize: '0.92rem', color: 'var(--color-text-secondary)' }}>
            নতুন ভোটার?{' '}
            <button
              id="btn-modal-signup-cta"
              onClick={onSignup}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--color-crimson)',
                fontWeight: 800,
                cursor: 'pointer',
                fontSize: '0.92rem',
                textDecoration: 'underline'
              }}
            >
              নতুন অ্যাকাউন্ট তৈরি করুন
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

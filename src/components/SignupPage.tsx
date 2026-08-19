import React, { useState } from 'react';
import { authService } from '../services/authService';
import { User } from '../types';
import { User as UserIcon, Mail, Lock, Eye, EyeOff, Sparkles, ArrowRight } from 'lucide-react';

interface SignupPageProps {
  onSignupSuccess: (user: User) => void;
  onNavigateLogin: () => void;
  onNavigateHome: () => void;
}

export const SignupPage: React.FC<SignupPageProps> = ({
  onSignupSuccess,
  onNavigateLogin
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim()) {
      setErrorMessage('অনুগ্রহ করে আপনার পুরো নাম লিখুন।');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMessage('অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।');
      return;
    }

    if (!password || password.length < 6) {
      setErrorMessage('পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('পাসওয়ার্ড এবং কনফার্ম পাসওয়ার্ড মিলছে না!');
      return;
    }

    setIsLoading(true);
    try {
      const res = await authService.signup(name, email, password, confirmPassword);
      if (res.success && res.user) {
        onSignupSuccess(res.user);
      } else {
        setErrorMessage(res.message);
      }
    } catch {
      setErrorMessage('অ্যাকাউন্ট তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="section-wrapper" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', paddingTop: '3rem' }}>
      <div className="app-container" style={{ width: '100%', maxWidth: '540px' }}>
        <div
          style={{
            background: '#FFF',
            border: '2px solid var(--color-gold)',
            borderRadius: 'var(--radius-xl)',
            padding: '2.5rem 2rem',
            boxShadow: 'var(--shadow-lg)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Decorative Corner Glow */}
          <div
            style={{
              position: 'absolute',
              top: '-30px',
              right: '-30px',
              width: '120px',
              height: '120px',
              background: 'radial-gradient(circle, rgba(212, 175, 55, 0.2) 0%, transparent 70%)',
              borderRadius: '50%',
              pointerEvents: 'none'
            }}
          />

          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🪔</div>
            <h1 className="font-bengali-title" style={{ fontSize: '2.1rem', color: 'var(--color-burgundy)', marginBottom: '0.4rem' }}>
              পুজো পরিক্রমার সঙ্গে যোগ দিন
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1rem' }}>
              আপনার পছন্দের প্যান্ডেলকে ভোট দিতে আজই যোগ দিন।
            </p>
          </div>

          {/* Error Message Box */}
          {errorMessage && (
            <div
              style={{
                background: '#FFEBEE',
                border: '1.5px solid #EF5350',
                color: '#C62828',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.92rem',
                fontWeight: 600,
                marginBottom: '1.5rem',
                lineHeight: '1.5'
              }}
            >
              ⚠️ {errorMessage}
            </div>
          )}

          {/* Signup Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {/* Name Field */}
            <div>
              <label
                htmlFor="signup-name"
                style={{ display: 'block', fontSize: '0.92rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}
              >
                আপনার পুরো নাম
              </label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <UserIcon size={18} color="var(--color-crimson)" style={{ position: 'absolute', left: '1rem', pointerEvents: 'none' }} />
                <input
                  id="signup-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="যেমন: অনির্বাণ চক্রবর্তী"
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem 0.75rem 2.75rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1.5px solid var(--color-cream-border)',
                    fontFamily: 'var(--font-bengali-ui)',
                    fontSize: '1rem',
                    color: 'var(--color-text-primary)',
                    outline: 'none',
                    transition: 'all 0.2s'
                  }}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--color-gold)')}
                  onBlur={(e) => (e.target.style.borderColor = 'var(--color-cream-border)')}
                />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="signup-email"
                style={{ display: 'block', fontSize: '0.92rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}
              >
                ইমেইল ঠিকানা
              </label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Mail size={18} color="var(--color-crimson)" style={{ position: 'absolute', left: '1rem', pointerEvents: 'none' }} />
                <input
                  id="signup-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem 0.75rem 2.75rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1.5px solid var(--color-cream-border)',
                    fontFamily: 'var(--font-bengali-ui)',
                    fontSize: '1rem',
                    color: 'var(--color-text-primary)',
                    outline: 'none',
                    transition: 'all 0.2s'
                  }}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--color-gold)')}
                  onBlur={(e) => (e.target.style.borderColor = 'var(--color-cream-border)')}
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="signup-password"
                style={{ display: 'block', fontSize: '0.92rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}
              >
                পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)
              </label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Lock size={18} color="var(--color-crimson)" style={{ position: 'absolute', left: '1rem', pointerEvents: 'none' }} />
                <input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="পাসওয়ার্ড দিন"
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem 2.75rem 0.75rem 2.75rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1.5px solid var(--color-cream-border)',
                    fontFamily: 'var(--font-bengali-ui)',
                    fontSize: '1rem',
                    color: 'var(--color-text-primary)',
                    outline: 'none',
                    transition: 'all 0.2s'
                  }}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--color-gold)')}
                  onBlur={(e) => (e.target.style.borderColor = 'var(--color-cream-border)')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '0.85rem',
                    background: 'none',
                    border: 'none',
                    color: 'var(--color-text-secondary)',
                    cursor: 'pointer'
                  }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Confirm Password Field */}
            <div>
              <label
                htmlFor="signup-confirm-password"
                style={{ display: 'block', fontSize: '0.92rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}
              >
                পাসওয়ার্ড নিশ্চিত করুন
              </label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Lock size={18} color="var(--color-crimson)" style={{ position: 'absolute', left: '1rem', pointerEvents: 'none' }} />
                <input
                  id="signup-confirm-password"
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="পুনরায় একই পাসওয়ার্ড লিখুন"
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem 0.75rem 2.75rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1.5px solid var(--color-cream-border)',
                    fontFamily: 'var(--font-bengali-ui)',
                    fontSize: '1rem',
                    color: 'var(--color-text-primary)',
                    outline: 'none',
                    transition: 'all 0.2s'
                  }}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--color-gold)')}
                  onBlur={(e) => (e.target.style.borderColor = 'var(--color-cream-border)')}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              id="btn-submit-signup"
              type="submit"
              disabled={isLoading}
              className="btn-hero-primary"
              style={{
                width: '100%',
                padding: '0.85rem',
                fontSize: '1.1rem',
                justifyContent: 'center',
                marginTop: '0.5rem'
              }}
            >
              {isLoading ? (
                <span>অ্যাকাউন্ট তৈরি হচ্ছে...</span>
              ) : (
                <>
                  <span>অ্যাকাউন্ট তৈরি করুন</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Switch to Login Link */}
          <div style={{ textAlign: 'center', marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid var(--color-cream-border)' }}>
            <p style={{ fontSize: '0.95rem', color: 'var(--color-text-secondary)' }}>
              ইতিমধ্যেই অ্যাকাউন্ট আছে?{' '}
              <button
                id="btn-goto-login"
                type="button"
                onClick={onNavigateLogin}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-crimson)',
                  fontWeight: 800,
                  cursor: 'pointer',
                  fontSize: '0.95rem',
                  textDecoration: 'underline'
                }}
              >
                লগ ইন করুন
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

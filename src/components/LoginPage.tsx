import React, { useState } from 'react';
import { authService } from '../services/authService';
import { User } from '../types';
import { Lock, Mail, Eye, EyeOff, Sparkles, ArrowRight, UserCheck } from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: (user: User) => void;
  onNavigateSignup: () => void;
  onNavigateHome: () => void;
  returnPandalName?: string | null;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLoginSuccess,
  onNavigateSignup,
  onNavigateHome,
  returnPandalName
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    if (!email.trim() || !password) {
      setErrorMessage('অনুগ্রহ করে আপনার ইমেইল এবং পাসওয়ার্ড লিখুন।');
      return;
    }

    setIsLoading(true);
    try {
      const res = await authService.login(email, password);
      if (res.success && res.user) {
        onLoginSuccess(res.user);
      } else {
        setErrorMessage(res.message);
      }
    } catch {
      setErrorMessage('লগ ইন করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
    } finally {
      setIsLoading(false);
    }
  };

  // Demo 1-click login helper
  const handleQuickDemoLogin = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('pujo2026');
    setErrorMessage('');
  };

  return (
    <div className="section-wrapper" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', paddingTop: '3rem' }}>
      <div className="app-container" style={{ width: '100%', maxWidth: '520px' }}>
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
            <h1 className="font-bengali-title" style={{ fontSize: '2.2rem', color: 'var(--color-burgundy)', marginBottom: '0.4rem' }}>
              পুজো পরিক্রমায় স্বাগতম
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1rem' }}>
              {returnPandalName ? (
                <strong style={{ color: 'var(--color-crimson)' }}>
                  “{returnPandalName}” কে ভোট দিতে লগ ইন করুন।
                </strong>
              ) : (
                'লগ ইন করে আপনার পছন্দের পুজোকে ভোট দিন।'
              )}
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

          {/* Login Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Email Field */}
            <div>
              <label
                htmlFor="login-email"
                style={{ display: 'block', fontSize: '0.92rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}
              >
                ইমেইল ঠিকানা
              </label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Mail size={18} color="var(--color-crimson)" style={{ position: 'absolute', left: '1rem', pointerEvents: 'none' }} />
                <input
                  id="login-email"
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
                htmlFor="login-password"
                style={{ display: 'block', fontSize: '0.92rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}
              >
                পাসওয়ার্ড
              </label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Lock size={18} color="var(--color-crimson)" style={{ position: 'absolute', left: '1rem', pointerEvents: 'none' }} />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="আপনার পাসওয়ার্ড লিখুন"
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

            {/* Submit Button */}
            <button
              id="btn-submit-login"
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
                <span>যাচাই করা হচ্ছে...</span>
              ) : (
                <>
                  <span>লগ ইন করুন</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Test Accounts Helper */}
          <div
            style={{
              marginTop: '1.75rem',
              padding: '1rem',
              background: 'var(--color-cream-muted)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-cream-border)'
            }}
          >
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <UserCheck size={14} color="var(--color-crimson)" />
              <span>টেস্টিং ডেমো অ্যাকাউন্ট (১-ক্লিকে পূরণ):</span>
            </div>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => {
                  setEmail('admin@kolkatapujo.in');
                  setPassword('adminpujo2026');
                }}
                style={{
                  background: '#FFEBEE',
                  border: '1.5px solid #FFCDD2',
                  padding: '0.25rem 0.6rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  color: '#C62828'
                }}
              >
                🛡️ প্রধান প্রশাসক (Admin)
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemoLogin('anirban@kolkatapujo.in')}
                style={{
                  background: '#FFF',
                  border: '1px solid var(--color-cream-border)',
                  padding: '0.25rem 0.6rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  color: 'var(--color-burgundy)'
                }}
              >
                অনির্বাণ
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemoLogin('poulomi.s@gmail.com')}
                style={{
                  background: '#FFF',
                  border: '1px solid var(--color-cream-border)',
                  padding: '0.25rem 0.6rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  color: 'var(--color-burgundy)'
                }}
              >
                পৌলমী
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemoLogin('sourav.c@festivals.in')}
                style={{
                  background: '#FFF',
                  border: '1px solid var(--color-cream-border)',
                  padding: '0.25rem 0.6rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  color: 'var(--color-burgundy)'
                }}
              >
                সৌরভ
              </button>
            </div>
          </div>

          {/* Switch to Signup Link */}
          <div style={{ textAlign: 'center', marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid var(--color-cream-border)' }}>
            <p style={{ fontSize: '0.95rem', color: 'var(--color-text-secondary)' }}>
              নতুন এখানে?{' '}
              <button
                id="btn-goto-signup"
                type="button"
                onClick={onNavigateSignup}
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
                অ্যাকাউন্ট তৈরি করুন
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

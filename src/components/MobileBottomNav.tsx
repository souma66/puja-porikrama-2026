import React, { useState } from 'react';
import { TabType, User } from '../types';
import {
  Home,
  Compass,
  Trophy,
  Heart,
  Menu,
  X,
  Layers,
  Info,
  User as UserIcon,
  LogIn,
  LogOut,
  ShieldCheck,
  Volume2,
  VolumeX,
  Sparkles
} from 'lucide-react';

interface MobileBottomNavProps {
  currentTab: TabType;
  onSelectTab: (tab: TabType) => void;
  currentUser: User | null;
  onNavigateLogin: () => void;
  onNavigateProfile: () => void;
  onLogout: () => void;
  isMuted?: boolean;
  onToggleAudio?: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentTab,
  onSelectTab,
  currentUser,
  onNavigateLogin,
  onNavigateProfile,
  onLogout,
  isMuted = false,
  onToggleAudio
}) => {
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  const handleOpenMore = () => {
    setIsMoreOpen(true);
  };

  const handleCloseMore = () => {
    setIsMoreOpen(false);
  };

  const handleSelectMoreOption = (tab: TabType) => {
    setIsMoreOpen(false);
    onSelectTab(tab);
  };

  const isMoreActive =
    currentTab === 'categories' ||
    currentTab === 'about' ||
    currentTab === 'profile' ||
    currentTab === 'login' ||
    currentTab === 'signup';

  return (
    <>
      {/* Fixed Bottom Nav */}
      <nav className="mobile-bottom-nav">
        {/* 🏠 হোম */}
        <button
          id="mobile-nav-home"
          className={`mobile-nav-item ${currentTab === 'home' ? 'active' : ''}`}
          onClick={() => onSelectTab('home')}
          aria-label="Home"
        >
          <Home size={22} className="mobile-nav-icon" />
          <span>হোম</span>
        </button>

        {/* 🪔 প্যান্ডেল */}
        <button
          id="mobile-nav-pandals"
          className={`mobile-nav-item ${currentTab === 'pandals' ? 'active' : ''}`}
          onClick={() => onSelectTab('pandals')}
          aria-label="Pandals"
        >
          <Compass size={22} className="mobile-nav-icon" />
          <span>প্যান্ডেল</span>
        </button>

        {/* 🏆 সেরা */}
        <button
          id="mobile-nav-leaderboard"
          className={`mobile-nav-item ${currentTab === 'leaderboard' ? 'active' : ''}`}
          onClick={() => onSelectTab('leaderboard')}
          aria-label="Leaderboard"
        >
          <Trophy size={22} className="mobile-nav-icon" />
          <span>সেরা</span>
        </button>

        {/* ❤️ আমার ভোট */}
        <button
          id="mobile-nav-myvotes"
          className={`mobile-nav-item ${currentTab === 'my-votes' ? 'active' : ''}`}
          onClick={() => onSelectTab('my-votes')}
          aria-label="My Votes"
        >
          <Heart size={22} className="mobile-nav-icon" />
          <span>আমার ভোট</span>
        </button>

        {/* ☰ আরও */}
        <button
          id="mobile-nav-more"
          className={`mobile-nav-item ${isMoreActive ? 'active' : ''}`}
          onClick={handleOpenMore}
          aria-label="More options"
        >
          <Menu size={22} className="mobile-nav-icon" />
          <span>আরও</span>
        </button>
      </nav>

      {/* Slide-Up Bottom Sheet Drawer for "আরও" */}
      {isMoreOpen && (
        <div className="mobile-drawer-backdrop" onClick={handleCloseMore}>
          <div className="mobile-drawer-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-drag-handle" />

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.25rem',
                paddingBottom: '0.75rem',
                borderBottom: '1px solid var(--color-cream-border)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.4rem' }}>🪔</span>
                <h3
                  className="font-bengali-title"
                  style={{ fontSize: '1.25rem', color: 'var(--color-burgundy)', margin: 0 }}
                >
                  পুজো পরিক্রমা মেনু
                </h3>
              </div>
              <button
                onClick={handleCloseMore}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-text-secondary)',
                  cursor: 'pointer',
                  padding: '4px'
                }}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Menu Links */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {/* Categories */}
              <button
                id="drawer-item-categories"
                onClick={() => handleSelectMoreOption('categories')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  padding: '0.85rem 1rem',
                  borderRadius: 'var(--radius-lg)',
                  background: currentTab === 'categories' ? 'var(--color-cream-muted)' : '#FFF',
                  border: '1px solid var(--color-cream-border)',
                  color: 'var(--color-burgundy)',
                  fontSize: '1rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <Layers size={20} color="#D4AF37" />
                <span>🌺 পুজোর নানা রূপ ও বিভাগ</span>
              </button>

              {/* About Us */}
              <button
                id="drawer-item-about"
                onClick={() => handleSelectMoreOption('about')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  padding: '0.85rem 1rem',
                  borderRadius: 'var(--radius-lg)',
                  background: currentTab === 'about' ? 'var(--color-cream-muted)' : '#FFF',
                  border: '1px solid var(--color-cream-border)',
                  color: 'var(--color-burgundy)',
                  fontSize: '1rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <Info size={20} color="#A81C28" />
                <span>ℹ️ আমাদের কথা ও পুজো কমিটি</span>
              </button>

              {/* Profile or Login */}
              {currentUser ? (
                <button
                  id="drawer-item-profile"
                  onClick={() => {
                    setIsMoreOpen(false);
                    onNavigateProfile();
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-lg)',
                    background: currentTab === 'profile' ? 'var(--color-cream-muted)' : '#FFF',
                    border: '1px solid var(--color-cream-border)',
                    color: 'var(--color-burgundy)',
                    fontSize: '1rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    style={{ width: '24px', height: '24px', borderRadius: '50%' }}
                  />
                  <span>👤 আমার প্রোফাইল ({currentUser.name.split(' ')[0]})</span>
                </button>
              ) : (
                <button
                  id="drawer-item-login"
                  onClick={() => {
                    setIsMoreOpen(false);
                    onNavigateLogin();
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-lg)',
                    background: 'linear-gradient(135deg, #FFF8E7 0%, #FFFDF9 100%)',
                    border: '1.5px solid var(--color-gold)',
                    color: 'var(--color-burgundy)',
                    fontSize: '1rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                >
                  <LogIn size={20} color="#D4AF37" />
                  <span>🔑 একাউন্টে লগ ইন করুন</span>
                </button>
              )}

              {/* Admin Panel Link (if Admin) */}
              {currentUser?.role === 'admin' && (
                <button
                  id="drawer-item-admin"
                  onClick={() => handleSelectMoreOption('admin')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-lg)',
                    background: 'rgba(74, 14, 23, 0.06)',
                    border: '1.5px solid var(--color-gold)',
                    color: 'var(--color-crimson)',
                    fontSize: '1rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                >
                  <ShieldCheck size={20} color="#D4AF37" />
                  <span>🛡️ অ্যাডমিন প্যানেল</span>
                </button>
              )}

              {/* Audio Dhak Beat Toggle */}
              {onToggleAudio && (
                <button
                  id="drawer-item-audio"
                  onClick={() => {
                    onToggleAudio();
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-lg)',
                    background: '#FFF',
                    border: '1px solid var(--color-cream-border)',
                    color: 'var(--color-burgundy)',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    {isMuted ? <VolumeX size={20} color="#A8929A" /> : <Volume2 size={20} color="#D4AF37" />}
                    <span>উৎসবের ঢাকের বাদ্যি</span>
                  </div>
                  <span
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      color: isMuted ? '#888' : '#2E7D32',
                      background: isMuted ? '#EEE' : '#E8F5E9',
                      padding: '2px 8px',
                      borderRadius: '10px'
                    }}
                  >
                    {isMuted ? 'নিঃশব্দ' : 'চালু'}
                  </span>
                </button>
              )}

              {/* Logout (if logged in) */}
              {currentUser && (
                <button
                  id="drawer-item-logout"
                  onClick={() => {
                    setIsMoreOpen(false);
                    onLogout();
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-lg)',
                    background: '#FFF5F5',
                    border: '1px solid #FFCDD2',
                    color: '#C62828',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    marginTop: '0.5rem'
                  }}
                >
                  <LogOut size={18} />
                  <span>লগ আউট করুন</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

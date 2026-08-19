import React, { useState, useRef, useEffect } from 'react';
import { TabType, User } from '../types';
import {
  Volume2,
  VolumeX,
  User as UserIcon,
  Heart,
  LogIn,
  LogOut,
  ChevronDown,
  ShieldCheck,
  Search
} from 'lucide-react';

interface NavbarProps {
  currentTab: TabType;
  onSelectTab: (tab: TabType) => void;
  currentUser: User | null;
  onOpenQuickVoteModal: () => void;
  onNavigateLogin: () => void;
  onNavigateSignup: () => void;
  onNavigateProfile: () => void;
  onLogout: () => void;
  isMuted: boolean;
  onToggleAudio: () => void;
  totalVotesCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  currentUser,
  onOpenQuickVoteModal,
  onNavigateLogin,
  onNavigateProfile,
  onLogout,
  isMuted,
  onToggleAudio
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="main-navbar">
      <div className="app-container">
        <div className="navbar-inner">
          {/* Brand Logo & Name (Desktop & Mobile) */}
          <div
            className="brand-logo"
            onClick={() => onSelectTab('home')}
            style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <div className="brand-logo-icon" style={{ flexShrink: 0 }}>
              🪔
            </div>
            <div className="brand-titles">
              <div className="brand-name">
                পুজো পরিক্রমা <span className="brand-year">২০২৬</span>
              </div>
              <span className="brand-tagline hidden md:block">শারদীয়ার রঙে, প্যান্ডেলের টানে</span>
            </div>
          </div>

          {/* Desktop Navigation Links (Hidden on Mobile) */}
          <div className="nav-links-desktop">
            <button
              id="nav-btn-home"
              className={`nav-item-btn ${currentTab === 'home' ? 'active' : ''}`}
              onClick={() => onSelectTab('home')}
            >
              <span>🏠</span> হোম
            </button>
            <button
              id="nav-btn-pandals"
              className={`nav-item-btn ${currentTab === 'pandals' ? 'active' : ''}`}
              onClick={() => onSelectTab('pandals')}
            >
              <span>🪔</span> প্যান্ডেল দেখুন
            </button>
            <button
              id="nav-btn-categories"
              className={`nav-item-btn ${currentTab === 'categories' ? 'active' : ''}`}
              onClick={() => onSelectTab('categories')}
            >
              <span>🌺</span> পুজোর বিভাগ
            </button>
            <button
              id="nav-btn-leaderboard"
              className={`nav-item-btn ${currentTab === 'leaderboard' ? 'active' : ''}`}
              onClick={() => onSelectTab('leaderboard')}
            >
              <span>🏆</span> সেরার তালিকা
            </button>
            <button
              id="nav-btn-myvotes"
              className={`nav-item-btn ${currentTab === 'my-votes' ? 'active' : ''}`}
              onClick={() => onSelectTab('my-votes')}
            >
              <span>❤️</span> আমার ভোট
            </button>
            <button
              id="nav-btn-about"
              className={`nav-item-btn ${currentTab === 'about' ? 'active' : ''}`}
              onClick={() => onSelectTab('about')}
            >
              <span>ℹ️</span> আমাদের কথা
            </button>
          </div>

          {/* Right Action Icons (Responsive for Mobile & Desktop) */}
          <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {/* Mobile Search Icon Button */}
            <button
              id="nav-mobile-search-btn"
              className="icon-btn-nav md:hidden"
              onClick={() => onSelectTab('pandals')}
              title="প্যান্ডেল খুঁজুন"
              aria-label="Search pandals"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(212, 175, 55, 0.4)',
                color: '#FFE082',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <Search size={18} />
            </button>

            {/* Festive Audio Toggle (Dhak Beats) */}
            <button
              id="nav-audio-toggle"
              className="icon-btn-nav"
              onClick={onToggleAudio}
              title={isMuted ? 'উৎসবের ঢাকের বাদ্যি বাজান' : 'শব্দ বন্ধ করুন'}
              aria-label="Festive audio toggle"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(212, 175, 55, 0.4)',
                color: '#FFE082',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} color="#FFD54F" />}
            </button>

            {/* Mobile Profile / Login Direct Button */}
            <button
              id="nav-mobile-user-btn"
              className="md:hidden"
              onClick={currentUser ? onNavigateProfile : onNavigateLogin}
              title={currentUser ? currentUser.name : 'লগ ইন করুন'}
              aria-label="User Account"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: currentUser
                  ? 'rgba(212, 175, 55, 0.2)'
                  : 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
                border: '1.5px solid #FFE082',
                color: currentUser ? '#FFE082' : '#2A060C',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                overflow: 'hidden'
              }}
            >
              {currentUser ? (
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <UserIcon size={18} />
              )}
            </button>

            {/* Desktop User Profile Dropdown / Login Button (Hidden on Mobile) */}
            <div className="hidden md:flex items-center gap-2">
              {currentUser ? (
                <div className="user-profile-wrapper" style={{ position: 'relative' }} ref={dropdownRef}>
                  <button
                    id="nav-user-dropdown-btn"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      background: 'rgba(255, 255, 255, 0.12)',
                      border: '1.5px solid var(--color-gold)',
                      borderRadius: 'var(--radius-full)',
                      padding: '0.35rem 0.85rem 0.35rem 0.4rem',
                      color: '#FFF',
                      cursor: 'pointer',
                      transition: 'all var(--transition-fast)',
                      fontFamily: 'var(--font-bengali-ui)',
                      whiteSpace: 'nowrap',
                      flexShrink: 0
                    }}
                  >
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        border: '1px solid var(--color-gold)',
                        objectFit: 'cover'
                      }}
                    />
                    <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>
                      নমস্কার, {currentUser.name.split(' ')[0]} 👋
                    </span>
                    <ChevronDown size={14} color="#FFE082" />
                  </button>

                  {/* Dropdown Menu */}
                  {isDropdownOpen && (
                    <div
                      id="nav-user-menu"
                      style={{
                        position: 'absolute',
                        top: 'calc(100% + 8px)',
                        right: 0,
                        width: '210px',
                        background: 'rgba(45, 8, 16, 0.98)',
                        backdropFilter: 'blur(16px)',
                        border: '1.5px solid var(--color-gold)',
                        borderRadius: 'var(--radius-lg)',
                        boxShadow: 'var(--shadow-xl)',
                        padding: '0.5rem',
                        zIndex: 200,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.25rem'
                      }}
                    >
                      <div
                        style={{
                          padding: '0.5rem 0.75rem',
                          borderBottom: '1px solid rgba(212, 175, 55, 0.25)',
                          marginBottom: '0.25rem'
                        }}
                      >
                        <div
                          style={{
                            color: '#FFF',
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}
                        >
                          {currentUser.name}
                        </div>
                        <div
                          style={{
                            color: '#FFE082',
                            fontSize: '0.78rem',
                            opacity: 0.85,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}
                        >
                          {currentUser.email}
                        </div>
                      </div>

                      <button
                        id="menu-item-profile"
                        onClick={() => {
                          setIsDropdownOpen(false);
                          onNavigateProfile();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          padding: '0.6rem 0.75rem',
                          borderRadius: 'var(--radius-md)',
                          background: 'none',
                          border: 'none',
                          color: '#FFF',
                          fontSize: '0.9rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <UserIcon size={16} color="#FFE082" />
                        <span>আমার প্রোফাইল</span>
                      </button>

                      <button
                        id="menu-item-myvotes"
                        onClick={() => {
                          setIsDropdownOpen(false);
                          onSelectTab('my-votes');
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          padding: '0.6rem 0.75rem',
                          borderRadius: 'var(--radius-md)',
                          background: 'none',
                          border: 'none',
                          color: '#FFF',
                          fontSize: '0.9rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <Heart size={16} color="#FF808C" />
                        <span>আমার ভোট</span>
                      </button>

                      {currentUser.role === 'admin' && (
                        <button
                          id="menu-item-admin"
                          onClick={() => {
                            setIsDropdownOpen(false);
                            onSelectTab('admin');
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.6rem 0.75rem',
                            borderRadius: 'var(--radius-md)',
                            background: 'rgba(212, 175, 55, 0.15)',
                            border: '1px solid rgba(212, 175, 55, 0.3)',
                            color: '#FFE082',
                            fontSize: '0.9rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            textAlign: 'left'
                          }}
                        >
                          <ShieldCheck size={16} color="#FFE082" />
                          <span>অ্যাডমিন প্যানেল</span>
                        </button>
                      )}

                      <button
                        id="menu-item-logout"
                        onClick={() => {
                          setIsDropdownOpen(false);
                          onLogout();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          padding: '0.6rem 0.75rem',
                          borderRadius: 'var(--radius-md)',
                          background: 'none',
                          border: 'none',
                          color: '#FF8A80',
                          fontSize: '0.9rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <LogOut size={16} />
                        <span>লগ আউট</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  id="nav-btn-login"
                  onClick={onNavigateLogin}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
                    color: '#2A060C',
                    border: '1px solid #FFE082',
                    padding: '0.45rem 1.1rem',
                    borderRadius: 'var(--radius-full)',
                    fontWeight: 800,
                    fontSize: '0.92rem',
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                    fontFamily: 'var(--font-bengali-ui)',
                    whiteSpace: 'nowrap'
                  }}
                >
                  <LogIn size={16} />
                  <span>লগ ইন করুন</span>
                </button>
              )}

              {/* Main Quick Vote Nav Button */}
              <button
                id="nav-btn-vote-cta"
                className="btn-vote-nav"
                onClick={onOpenQuickVoteModal}
              >
                <Heart size={18} fill="#FFF" />
                <span>ভোট দিন</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

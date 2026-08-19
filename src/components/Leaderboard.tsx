import React, { useState, useMemo, useCallback } from 'react';
import { Pandal, User, CategoryId } from '../types';
import {
  Trophy,
  Search,
  RotateCw,
  Share2,
  Heart,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Copy,
  Check,
  Compass,
  ArrowRight,
  Flame
} from 'lucide-react';
import { toBengaliNumerals } from '../services/geoService';

interface LeaderboardProps {
  pandals: Pandal[];
  userVotedIds: string[];
  currentUser: User | null;
  onViewDetails: (pandal: Pandal) => void;
  onVote: (pandal: Pandal) => void;
  onSharePandal: (pandal: Pandal) => void;
  onRefresh: () => Promise<void>;
  onNavigateLogin: () => void;
  onNavigatePandals: () => void;
  onShowToast: (message: string, type?: 'success' | 'warning') => void;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({
  pandals,
  userVotedIds,
  currentUser,
  onViewDetails,
  onVote,
  onSharePandal,
  onRefresh,
  onNavigateLogin,
  onNavigatePandals,
  onShowToast
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('overall');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const leaderboardCategories = [
    { id: 'overall', name: 'সামগ্রিক', icon: '🏆' },
    { id: 'best_theme', name: 'সেরা থিম', icon: '🎨' },
    { id: 'best_traditional', name: 'সেরা সাবেকিয়ানা', icon: '🏛️' },
    { id: 'best_lighting', name: 'সেরা আলোকসজ্জা', icon: '💡' },
    { id: 'best_decor', name: 'সেরা সাজসজ্জা', icon: '🌸' },
    { id: 'best_concept', name: 'সেরা ভাবনা', icon: '💭' },
    { id: 'award_winner', name: 'পুরস্কারপ্রাপ্ত', icon: '👑' }
  ];

  // Refresh handler
  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await onRefresh();
      onShowToast('সেরার তালিকা সফলভাবে আপডেট হয়েছে!', 'success');
    } catch {
      onShowToast('তথ্য আপডেট করতে ব্যর্থ হয়েছে।', 'warning');
    } finally {
      setIsRefreshing(false);
    }
  };

  // Filter & sort pandals by real vote counts descending
  const rankedPandals = useMemo(() => {
    let list = [...pandals];

    // 1. Category Filter
    if (filterCategory !== 'overall') {
      list = list.filter((p) => p.category === filterCategory);
    }

    // 2. Search Query Filter (Name, Area, CategoryName, Theme)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.area.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.theme.toLowerCase().includes(q)
      );
    }

    // 3. Sort by real database vote count descending
    list.sort((a, b) => (b.voteCount || 0) - (a.voteCount || 0));
    return list;
  }, [pandals, filterCategory, searchQuery]);

  // Top 3 for podium
  const top3 = rankedPandals.slice(0, 3);
  const remainingRankings = rankedPandals.slice(3);
  const maxVotes = rankedPandals.length > 0 ? Math.max(rankedPandals[0].voteCount, 1) : 1;

  // Handle Share Leaderboard
  const handleShareLeaderboard = () => {
    const shareData = {
      title: 'পুজো পরিক্রমা ২০২৬ — লাইভ ভোটের লড়াই',
      text: '“পুজো পরিক্রমা ২০২৬-এ দেখুন কোন প্যান্ডেল ভোটে এগিয়ে! আপনার পছন্দের পুজোকেও ভোট দিন।”',
      url: window.location.origin + '/leaderboard'
    };

    if (navigator.share) {
      navigator.share(shareData).catch(() => {
        setIsShareModalOpen(true);
      });
    } else {
      setIsShareModalOpen(true);
    }
  };

  const handleCopyShareLink = () => {
    navigator.clipboard.writeText(window.location.origin + '/leaderboard');
    setCopiedLink(true);
    onShowToast('লিডারবোর্ড লিঙ্ক কপি করা হয়েছে!', 'success');
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleVoteClick = (pandal: Pandal) => {
    if (!currentUser) {
      onShowToast('ভোট দিতে আগে লগ ইন করুন।', 'warning');
      onNavigateLogin();
      return;
    }
    onVote(pandal);
  };

  return (
    <div className="section-wrapper" style={{ paddingTop: '2.5rem' }}>
      <div className="app-container">
        {/* 1. Header Banner */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: '#D4AF37',
              fontWeight: '800',
              marginBottom: '0.5rem'
            }}
          >
            <Trophy size={22} color="#D4AF37" />
            <span>লাইভ গণভোট ২০২৬ • সার্বজনীন সেরার লড়াই</span>
          </div>
          <h1
            className="font-bengali-title"
            style={{ fontSize: '2.7rem', color: 'var(--color-burgundy)', marginBottom: '0.5rem' }}
          >
            🏆 ভোটের লড়াইয়ে কে এগিয়ে?
          </h1>
          <p
            style={{
              color: 'var(--color-text-secondary)',
              fontSize: '1.15rem',
              maxWidth: '640px',
              margin: '0 auto'
            }}
          >
            “আপনার ভোটেই তৈরি হচ্ছে এবারের সেরার তালিকা।”
          </p>

          {/* Quick Actions Header Row (Refresh & Share) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              marginTop: '1.5rem',
              flexWrap: 'wrap'
            }}
          >
            <button
              id="btn-refresh-leaderboard"
              onClick={handleRefresh}
              disabled={isRefreshing}
              style={{
                background: '#FFF',
                border: '1.5px solid var(--color-cream-border)',
                color: 'var(--color-burgundy)',
                padding: '0.55rem 1.25rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.92rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                cursor: isRefreshing ? 'wait' : 'pointer',
                boxShadow: 'var(--shadow-sm)',
                transition: 'all 0.2s'
              }}
            >
              <RotateCw size={16} className={isRefreshing ? 'animate-spin' : ''} color="var(--color-crimson)" />
              <span>{isRefreshing ? 'সেরার তালিকা আপডেট হচ্ছে...' : '🔄 আপডেট করুন'}</span>
            </button>

            <button
              id="btn-share-leaderboard"
              onClick={handleShareLeaderboard}
              style={{
                background: 'linear-gradient(135deg, #4A0E17 0%, #2A060C 100%)',
                border: '1.5px solid var(--color-gold)',
                color: '#FFE082',
                padding: '0.55rem 1.25rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.92rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(74, 14, 23, 0.25)',
                transition: 'all 0.2s'
              }}
            >
              <Share2 size={16} />
              <span>↗️ লিডারবোর্ড শেয়ার করুন</span>
            </button>
          </div>
        </div>

        {/* 2. Prominent Search Bar */}
        <div style={{ maxWidth: '680px', margin: '0 auto 2.25rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              background: '#FFF',
              border: '2px solid var(--color-gold)',
              borderRadius: 'var(--radius-full)',
              padding: '0.45rem 1.25rem',
              boxShadow: '0 6px 20px rgba(74, 14, 23, 0.1)'
            }}
          >
            <Search size={20} color="var(--color-crimson)" style={{ marginRight: '0.65rem', flexShrink: 0 }} />
            <input
              id="leaderboard-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="🔍 প্যান্ডেল খুঁজুন..."
              style={{
                border: 'none',
                outline: 'none',
                width: '100%',
                fontFamily: 'var(--font-bengali-ui)',
                fontSize: '1.05rem',
                color: 'var(--color-text-primary)',
                background: 'transparent'
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-text-secondary)',
                  cursor: 'pointer',
                  fontWeight: '700',
                  fontSize: '0.85rem'
                }}
              >
                মুছুন ✕
              </button>
            )}
          </div>
        </div>

        {/* 3. Category Filter Tabs */}
        <div
          className="hide-scrollbar"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            overflowX: 'auto',
            paddingBottom: '0.75rem',
            marginBottom: '2.5rem',
            maxWidth: '100%',
            WebkitOverflowScrolling: 'touch',
            touchAction: 'pan-x'
          }}
        >
          {leaderboardCategories.map((cat) => {
            const isSelected = filterCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`btn-lb-cat-${cat.id}`}
                onClick={() => setFilterCategory(cat.id)}
                style={{
                  background: isSelected ? 'var(--color-burgundy)' : '#FFF',
                  color: isSelected ? '#FFF' : 'var(--color-text-primary)',
                  border: isSelected ? '1.5px solid var(--color-gold)' : '1px solid var(--color-cream-border)',
                  padding: '0.5rem 1.15rem',
                  borderRadius: 'var(--radius-full)',
                  fontFamily: 'var(--font-bengali-ui)',
                  fontSize: '0.92rem',
                  fontWeight: isSelected ? 800 : 600,
                  cursor: 'pointer',
                  boxShadow: isSelected ? '0 4px 14px rgba(74, 14, 23, 0.25)' : 'var(--shadow-sm)',
                  transition: 'all 0.2s',
                  whiteSpace: 'nowrap',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  flexShrink: 0
                }}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* 4. Top 3 Podium Cards or Empty State */}
        {rankedPandals.length === 0 ? (
          /* Empty State */
          <div
            style={{
              textAlign: 'center',
              padding: '4.5rem 1.5rem',
              background: '#FFF',
              borderRadius: 'var(--radius-xl)',
              border: '2px dashed var(--color-cream-border)',
              boxShadow: 'var(--shadow-sm)',
              maxWidth: '640px',
              margin: '0 auto 3rem'
            }}
          >
            <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🪔</div>
            <h3
              className="font-bengali-title"
              style={{ fontSize: '1.8rem', color: 'var(--color-burgundy)', marginBottom: '0.5rem' }}
            >
              এখনও কোনো ভোট পড়েনি।
            </h3>
            <p
              style={{
                color: 'var(--color-text-secondary)',
                maxWidth: '480px',
                margin: '0 auto 1.75rem',
                fontSize: '1.05rem',
                lineHeight: '1.6'
              }}
            >
              “আপনার পছন্দের প্যান্ডেলকে প্রথম ভোটটি দিন!”
            </p>
            <button
              id="btn-empty-explore-pandals"
              className="btn-hero-primary"
              style={{ display: 'inline-flex', padding: '0.75rem 1.85rem', fontSize: '1rem', gap: '0.5rem' }}
              onClick={onNavigatePandals}
            >
              <Compass size={18} />
              <span>প্যান্ডেল ঘুরে দেখুন</span>
              <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <>
            {/* Top 3 Podium (Shown when at least 1 pandal exists) */}
            {top3.length > 0 && (
              <div className="podium-container" style={{ marginBottom: '3.5rem' }}>
                {/* Rank 2 (Silver) */}
                {top3[1] && (
                  <div
                    className="podium-card podium-rank-2"
                    onClick={() => onViewDetails(top3[1])}
                    style={{ cursor: 'pointer', position: 'relative' }}
                  >
                    {/* Rank Badge */}
                    <div className="podium-badge-icon badge-silver">🥈</div>

                    {/* Top 3 Badge */}
                    <div
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        background: '#E2E8F0',
                        color: '#2D3748',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        padding: '0.2rem 0.55rem',
                        borderRadius: 'var(--radius-full)'
                      }}
                    >
                      🥈 শীর্ষ ৩
                    </div>

                    {/* User Voted Badge */}
                    {userVotedIds.includes(top3[1].id) && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '12px',
                          right: '12px',
                          background: '#E8F5E9',
                          color: '#2E7D32',
                          border: '1px solid #A5D6A7',
                          fontSize: '0.75rem',
                          fontWeight: 800,
                          padding: '0.2rem 0.6rem',
                          borderRadius: 'var(--radius-full)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '3px'
                        }}
                      >
                        <CheckCircle2 size={12} />
                        <span>❤️ আপনার ভোট</span>
                      </div>
                    )}

                    <div className="podium-avatar-wrap" style={{ borderColor: '#A0AEC0' }}>
                      <img
                        src={top3[1].heroImage}
                        alt={top3[1].name}
                        className="podium-avatar-img"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/pandals/santosh-mitra.jpg';
                        }}
                      />
                    </div>
                    <span style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', fontWeight: '700' }}>
                      🥈 ২য় স্থান
                    </span>
                    <h3 className="podium-title">{top3[1].name}</h3>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                      📍 {top3[1].area} • {top3[1].categoryName}
                    </span>

                    <div className="podium-votes">
                      ❤️ {toBengaliNumerals(top3[1].voteCount)} ভোট
                    </div>

                    {/* Action Buttons */}
                    <div style={{ display: 'flex', gap: '0.5rem', width: '100%', marginTop: '0.85rem' }}>
                      <button
                        className="btn-card-details"
                        style={{ flex: '1', fontSize: '0.82rem', padding: '0.5rem 0.65rem' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onViewDetails(top3[1]);
                        }}
                      >
                        বিস্তারিত
                      </button>

                      <button
                        className={`btn-card-vote ${userVotedIds.includes(top3[1].id) ? 'btn-card-voted' : ''}`}
                        style={{ flex: '1.2', fontSize: '0.82rem', padding: '0.5rem 0.65rem' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleVoteClick(top3[1]);
                        }}
                      >
                        <Heart size={14} fill={userVotedIds.includes(top3[1].id) ? '#2E7D32' : '#FFF'} />
                        <span>{userVotedIds.includes(top3[1].id) ? 'ভোট দেওয়া হয়েছে' : 'ভোট দিন'}</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Rank 1 (Gold - #1) */}
                {top3[0] && (
                  <div
                    className="podium-card podium-rank-1"
                    onClick={() => onViewDetails(top3[0])}
                    style={{ cursor: 'pointer', position: 'relative' }}
                  >
                    {/* Gold Crown Badge */}
                    <div className="podium-badge-icon badge-gold">🥇</div>

                    {/* #1 Winner Badge */}
                    <div
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        background: 'linear-gradient(135deg, #B8860B 0%, #D4AF37 100%)',
                        color: '#FFF',
                        fontSize: '0.75rem',
                        fontWeight: 900,
                        padding: '0.25rem 0.65rem',
                        borderRadius: 'var(--radius-full)',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.25)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '3px'
                      }}
                    >
                      <Sparkles size={12} fill="#FFF" />
                      <span>👑 এই মুহূর্তের সেরা</span>
                    </div>

                    {/* User Voted Badge */}
                    {userVotedIds.includes(top3[0].id) && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '12px',
                          right: '12px',
                          background: '#E8F5E9',
                          color: '#2E7D32',
                          border: '1px solid #A5D6A7',
                          fontSize: '0.75rem',
                          fontWeight: 800,
                          padding: '0.2rem 0.6rem',
                          borderRadius: 'var(--radius-full)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '3px'
                        }}
                      >
                        <CheckCircle2 size={12} />
                        <span>❤️ আপনার ভোট</span>
                      </div>
                    )}

                    <div className="podium-avatar-wrap">
                      <img
                        src={top3[0].heroImage}
                        alt={top3[0].name}
                        className="podium-avatar-img"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/pandals/sreebhumi.jpg';
                        }}
                      />
                    </div>
                    <span style={{ fontSize: '0.9rem', color: '#AA820A', fontWeight: '800' }}>
                      🥇 ১ম স্থান (শীর্ষে)
                    </span>
                    <h3 className="podium-title" style={{ fontSize: '1.45rem' }}>
                      {top3[0].name}
                    </h3>
                    <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                      📍 {top3[0].area} • {top3[0].categoryName}
                    </span>

                    <div className="podium-votes" style={{ fontSize: '1.85rem' }}>
                      ❤️ {toBengaliNumerals(top3[0].voteCount)} ভোট
                    </div>

                    {/* Action Buttons */}
                    <div style={{ display: 'flex', gap: '0.5rem', width: '100%', marginTop: '0.85rem' }}>
                      <button
                        className="btn-card-details"
                        style={{ flex: '1', fontSize: '0.85rem', padding: '0.55rem 0.75rem' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onViewDetails(top3[0]);
                        }}
                      >
                        বিস্তারিত
                      </button>

                      <button
                        className={`btn-card-vote ${userVotedIds.includes(top3[0].id) ? 'btn-card-voted' : ''}`}
                        style={{ flex: '1.3', fontSize: '0.85rem', padding: '0.55rem 0.75rem' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleVoteClick(top3[0]);
                        }}
                      >
                        <Heart size={14} fill={userVotedIds.includes(top3[0].id) ? '#2E7D32' : '#FFF'} />
                        <span>{userVotedIds.includes(top3[0].id) ? 'ভোট দেওয়া হয়েছে' : 'ভোট দিন'}</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Rank 3 (Bronze) */}
                {top3[2] && (
                  <div
                    className="podium-card podium-rank-3"
                    onClick={() => onViewDetails(top3[2])}
                    style={{ cursor: 'pointer', position: 'relative' }}
                  >
                    {/* Rank Badge */}
                    <div className="podium-badge-icon badge-bronze">🥉</div>

                    {/* Top 3 Badge */}
                    <div
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        background: '#FEEBC8',
                        color: '#7B341E',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        padding: '0.2rem 0.55rem',
                        borderRadius: 'var(--radius-full)'
                      }}
                    >
                      🥉 শীর্ষ ৩
                    </div>

                    {/* User Voted Badge */}
                    {userVotedIds.includes(top3[2].id) && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '12px',
                          right: '12px',
                          background: '#E8F5E9',
                          color: '#2E7D32',
                          border: '1px solid #A5D6A7',
                          fontSize: '0.75rem',
                          fontWeight: 800,
                          padding: '0.2rem 0.6rem',
                          borderRadius: 'var(--radius-full)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '3px'
                        }}
                      >
                        <CheckCircle2 size={12} />
                        <span>❤️ আপনার ভোট</span>
                      </div>
                    )}

                    <div className="podium-avatar-wrap" style={{ borderColor: '#CD7F32' }}>
                      <img
                        src={top3[2].heroImage}
                        alt={top3[2].name}
                        className="podium-avatar-img"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/pandals/ekdalia.jpg';
                        }}
                      />
                    </div>
                    <span style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', fontWeight: '700' }}>
                      🥉 ৩য় স্থান
                    </span>
                    <h3 className="podium-title">{top3[2].name}</h3>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                      📍 {top3[2].area} • {top3[2].categoryName}
                    </span>

                    <div className="podium-votes">
                      ❤️ {toBengaliNumerals(top3[2].voteCount)} ভোট
                    </div>

                    {/* Action Buttons */}
                    <div style={{ display: 'flex', gap: '0.5rem', width: '100%', marginTop: '0.85rem' }}>
                      <button
                        className="btn-card-details"
                        style={{ flex: '1', fontSize: '0.82rem', padding: '0.5rem 0.65rem' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onViewDetails(top3[2]);
                        }}
                      >
                        বিস্তারিত
                      </button>

                      <button
                        className={`btn-card-vote ${userVotedIds.includes(top3[2].id) ? 'btn-card-voted' : ''}`}
                        style={{ flex: '1.2', fontSize: '0.82rem', padding: '0.5rem 0.65rem' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleVoteClick(top3[2]);
                        }}
                      >
                        <Heart size={14} fill={userVotedIds.includes(top3[2].id) ? '#2E7D32' : '#FFF'} />
                        <span>{userVotedIds.includes(top3[2].id) ? 'ভোট দেওয়া হয়েছে' : 'ভোট দিন'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 5. Remaining Rankings (#4, #5, #6, ...) */}
            {remainingRankings.length > 0 && (
              <div style={{ marginTop: '3.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <h2
                    className="font-bengali-title"
                    style={{ fontSize: '1.65rem', color: 'var(--color-burgundy)' }}
                  >
                    📊 সম্পূর্ণ ভোটের ক্রমতালিকা (র‍্যাঙ্ক #৪ হতে)
                  </h2>
                  <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                    মোট {toBengaliNumerals(rankedPandals.length)} টি প্যান্ডেল অন্তর্ভুক্ত
                  </span>
                </div>

                <div className="leaderboard-list">
                  {remainingRankings.map((pandal, idx) => {
                    const actualRank = idx + 4;
                    const votePercentage = Math.round(((pandal.voteCount || 0) / maxVotes) * 100);
                    const hasVotedForThis = userVotedIds.includes(pandal.id);

                    return (
                      <div
                        key={pandal.id}
                        className="leaderboard-row"
                        style={{
                          background: hasVotedForThis ? '#F9FBE7' : '#FFF',
                          border: hasVotedForThis ? '1.5px solid #C0CA33' : '1px solid var(--color-cream-border)'
                        }}
                      >
                        {/* Rank Number */}
                        <div className="rank-number" style={{ color: 'var(--color-burgundy)' }}>
                          #{toBengaliNumerals(actualRank)}
                        </div>

                        {/* Thumbnail Image */}
                        <img
                          src={pandal.heroImage}
                          alt={pandal.name}
                          className="leaderboard-thumb"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/pandals/sreebhumi.jpg';
                          }}
                        />

                        {/* Details & Progress Bar */}
                        <div style={{ flex: '1', minWidth: 0 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                            <h4
                              style={{
                                fontFamily: 'var(--font-bengali-title)',
                                fontSize: '1.15rem',
                                fontWeight: '800',
                                color: 'var(--color-burgundy)',
                                cursor: 'pointer'
                              }}
                              onClick={() => onViewDetails(pandal)}
                            >
                              {pandal.name}
                            </h4>

                            {hasVotedForThis && (
                              <span
                                style={{
                                  background: '#E8F5E9',
                                  color: '#2E7D32',
                                  border: '1px solid #A5D6A7',
                                  fontSize: '0.72rem',
                                  fontWeight: 800,
                                  padding: '0.15rem 0.5rem',
                                  borderRadius: 'var(--radius-full)',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '2px'
                                }}
                              >
                                <CheckCircle2 size={11} />
                                <span>❤️ আপনার ভোট</span>
                              </span>
                            )}
                          </div>

                          <div style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', marginBottom: '0.35rem' }}>
                            📍 {pandal.area} • <span style={{ color: 'var(--color-crimson)', fontWeight: '700' }}>{pandal.categoryName}</span>
                          </div>

                          {/* Progress Bar of Votes */}
                          <div
                            style={{
                              width: '100%',
                              maxWidth: '280px',
                              height: '6px',
                              background: 'var(--color-cream-muted)',
                              borderRadius: 'var(--radius-full)',
                              overflow: 'hidden'
                            }}
                          >
                            <div
                              style={{
                                width: `${votePercentage}%`,
                                height: '100%',
                                background: 'linear-gradient(90deg, #A81C28, #D4AF37)',
                                borderRadius: 'var(--radius-full)'
                              }}
                            />
                          </div>
                        </div>

                        {/* Real Vote Count */}
                        <div style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                          <div
                            className="font-bengali-title"
                            style={{ fontSize: '1.25rem', fontWeight: '900', color: 'var(--color-crimson)' }}
                          >
                            {toBengaliNumerals(pandal.voteCount)}
                          </div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>ভোট</span>
                        </div>

                        {/* Action Buttons */}
                        <div className="leaderboard-row-action" style={{ display: 'flex', gap: '0.4rem' }}>
                          <button
                            id={`lb-btn-view-${pandal.id}`}
                            className="btn-card-details"
                            style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}
                            onClick={() => onViewDetails(pandal)}
                          >
                            বিস্তারিত
                          </button>

                          <button
                            id={`lb-btn-vote-${pandal.id}`}
                            className={`btn-card-vote ${hasVotedForThis ? 'btn-card-voted' : ''}`}
                            style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}
                            onClick={() => handleVoteClick(pandal)}
                          >
                            <Heart size={13} fill={hasVotedForThis ? '#2E7D32' : '#FFF'} />
                            <span>{hasVotedForThis ? 'ভোট দেওয়া হয়েছে' : 'ভোট দিন'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}

        {/* 6. Trust & Transparency Info Box (🛡️ ভোট সম্পর্কে) */}
        <div
          style={{
            marginTop: '4rem',
            background: '#FFFDF9',
            border: '1.5px solid var(--color-gold)',
            borderRadius: 'var(--radius-xl)',
            padding: '1.75rem 2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1.25rem',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div
            style={{
              background: 'linear-gradient(135deg, #4A0E17 0%, #2A060C 100%)',
              color: '#FFE082',
              padding: '0.85rem',
              borderRadius: 'var(--radius-lg)',
              flexShrink: 0
            }}
          >
            <ShieldCheck size={28} />
          </div>
          <div>
            <h4
              className="font-bengali-title"
              style={{ fontSize: '1.2rem', color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}
            >
              🛡️ ভোট সম্পর্কে
            </h4>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: '1.6', margin: 0 }}>
              প্রতিটি অ্যাকাউন্ট থেকে একটি প্যান্ডেলের জন্য একবারই ভোট দেওয়া যায়। সেরার তালিকা প্রকৃত ভোটের ভিত্তিতে তৈরি হয়।
            </p>
          </div>
        </div>

        {/* Share Modal Dialog */}
        {isShareModalOpen && (
          <div className="modal-overlay" onClick={() => setIsShareModalOpen(false)}>
            <div
              className="modal-content"
              style={{ maxWidth: '440px' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <h3 className="font-bengali-title" style={{ fontSize: '1.4rem', color: 'var(--color-burgundy)' }}>
                  ↗️ লিডারবোর্ড শেয়ার করুন
                </h3>
                <button
                  onClick={() => setIsShareModalOpen(false)}
                  style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer' }}
                >
                  ✕
                </button>
              </div>

              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: '1.5' }}>
                “পুজো পরিক্রমা ২০২৬-এ দেখুন কোন প্যান্ডেল ভোটে এগিয়ে! বন্ধুদের সঙ্গে শেয়ার করে তাদেরও ভোট দিতে উৎসাহিত করুন।”
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {/* WhatsApp */}
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent('পুজো পরিক্রমা ২০২৬-এ দেখুন কোন প্যান্ডেল ভোটে এগিয়ে! আপনার পছন্দের পুজোকেও ভোট দিন: ' + window.location.origin + '/leaderboard')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hero-primary"
                  style={{
                    background: '#25D366',
                    borderColor: '#25D366',
                    justifyContent: 'center',
                    padding: '0.65rem'
                  }}
                >
                  💬 হোয়াটসঅ্যাপে শেয়ার করুন
                </a>

                {/* Facebook */}
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.origin + '/leaderboard')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-card-details"
                  style={{
                    background: '#1877F2',
                    color: '#FFF',
                    borderColor: '#1877F2',
                    justifyContent: 'center',
                    padding: '0.65rem'
                  }}
                >
                  🌐 ফেসবুকে শেয়ার করুন
                </a>

                {/* Copy Link */}
                <button
                  onClick={handleCopyShareLink}
                  className="btn-card-details"
                  style={{
                    justifyContent: 'center',
                    padding: '0.65rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  {copiedLink ? <Check size={16} color="#2E7D32" /> : <Copy size={16} />}
                  <span>{copiedLink ? 'লিঙ্ক কপি হয়েছে!' : '📋 লিঙ্ক কপি করুন'}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

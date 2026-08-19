import React, { useState, useEffect, useMemo, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { TabType, AdminTab, Pandal, User, CategoryId } from './types';
import { databaseService } from './services/databaseService';
import { authService } from './services/authService';
import { festiveAudio } from './services/audioService';

import { ShiuliParticles } from './components/ShiuliParticles';
import { Navbar } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Hero } from './components/Hero';
import { QuickDiscoveryBar } from './components/QuickDiscoveryBar';
import { FeaturedSection } from './components/FeaturedSection';
import { TrendingSection } from './components/TrendingSection';
import { TopVotedSection } from './components/TopVotedSection';
import { CategorySection } from './components/CategorySection';
import { NearbySection } from './components/NearbySection';
import { HowVotingWorks } from './components/HowVotingWorks';
import { LeaderboardBanner } from './components/LeaderboardBanner';
import { TrustSection } from './components/TrustSection';
import { PandalExplorer } from './components/PandalExplorer';
import { PandalDetailsPage } from './components/PandalDetailsPage';
import { Leaderboard } from './components/Leaderboard';
import { MyVotes } from './components/MyVotes';
import { AboutUs } from './components/AboutUs';
import { LoginPage } from './components/LoginPage';
import { SignupPage } from './components/SignupPage';
import { UserProfilePage } from './components/UserProfilePage';
import { LoginPromptModal } from './components/LoginPromptModal';
import { QuickVoteModal } from './components/QuickVoteModal';
import { InteractiveMapModal } from './components/InteractiveMapModal';
import { ShareModal } from './components/ShareModal';
import { Footer } from './components/Footer';
import { NotFoundPage } from './components/NotFoundPage';

// Admin Components
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminAccessDenied } from './components/admin/AdminAccessDenied';

import { Heart, Sparkles, X, Loader2 } from 'lucide-react';

export function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('home');
  const [currentAdminTab, setCurrentAdminTab] = useState<AdminTab>('dashboard');
  const [editingPandal, setEditingPandal] = useState<Pandal | null>(null);
  const [pandalDetailsId, setPandalDetailsId] = useState<string | null>(null);
  const [pandals, setPandals] = useState<Pandal[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(() => authService.getCurrentUser());
  const [searchFilterQuery, setSearchFilterQuery] = useState<string>('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<CategoryId>('all');
  const [isLoadingPandals, setIsLoadingPandals] = useState<boolean>(true);
  const [, setIsVotingInProgress] = useState<boolean>(false);
  
  // Pending vote target if unauthenticated user clicks vote
  const [pendingVotePandal, setPendingVotePandal] = useState<Pandal | null>(null);
  const [isLoginPromptOpen, setIsLoginPromptOpen] = useState(false);

  // Modals
  const [activeSharePandal, setActiveSharePandal] = useState<Pandal | null>(null);
  const [isQuickVoteOpen, setIsQuickVoteOpen] = useState(false);
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);

  // Audio & Toast
  const [isMuted, setIsMuted] = useState(festiveAudio.getMuted());
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'warning' } | null>(null);

  // Load real pandals from Database and parse initial route
  const refreshPandalsData = useCallback(async () => {
    try {
      const dbPandals = await databaseService.getPandals();
      setPandals(dbPandals);
    } catch (e) {
      console.error('Error refreshing pandals from database', e);
    } finally {
      setIsLoadingPandals(false);
    }
  }, []);

  // Show Toast notification
  const showToast = useCallback((message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 4500);
  }, []);

  useEffect(() => {
    authService.init();
    refreshPandalsData();
    const user = authService.getCurrentUser();
    setCurrentUser(user);

    // Initial Path Parsing
    const path = window.location.pathname;
    if (path.startsWith('/admin')) {
      setCurrentTab('admin');
      if (path === '/admin/pandals') {
        setCurrentAdminTab('pandals');
      } else if (path === '/admin/pandals/new') {
        setCurrentAdminTab('new-pandal');
      } else if (path.startsWith('/admin/pandals/') && path.endsWith('/edit')) {
        const editId = path.replace('/admin/pandals/', '').replace('/edit', '').trim();
        setCurrentAdminTab('edit-pandal');
        databaseService.getPandals().then((all) => {
          const match = all.find((p) => p.id === editId);
          if (match) setEditingPandal(match);
        });
      } else if (path === '/admin/votes') {
        setCurrentAdminTab('votes');
      } else if (path === '/admin/users') {
        setCurrentAdminTab('users');
      } else {
        setCurrentAdminTab('dashboard');
      }
    } else if (path.startsWith('/pandals/') && path.length > 9) {
      const pid = path.replace('/pandals/', '').trim();
      setPandalDetailsId(pid);
      setCurrentTab('pandals');
    } else if (path === '/pandals') {
      setPandalDetailsId(null);
      setCurrentTab('pandals');
    } else if (path === '/categories') {
      setPandalDetailsId(null);
      setCurrentTab('categories');
    } else if (path === '/leaderboard') {
      setPandalDetailsId(null);
      setCurrentTab('leaderboard');
    } else if (path === '/my-votes') {
      setPandalDetailsId(null);
      setCurrentTab('my-votes');
    } else if (path === '/about') {
      setPandalDetailsId(null);
      setCurrentTab('about');
    } else if (path === '/login') {
      setPandalDetailsId(null);
      setCurrentTab('login');
    } else if (path === '/signup') {
      setPandalDetailsId(null);
      setCurrentTab('signup');
    } else if (path === '/profile') {
      setPandalDetailsId(null);
      setCurrentTab('profile');
    } else if (path === '/' || path === '') {
      setPandalDetailsId(null);
      setCurrentTab('home');
    } else {
      setPandalDetailsId(null);
      setCurrentTab('404');
    }

    // Handle Browser Back/Forward navigation
    const handlePopState = () => {
      const currentPath = window.location.pathname;
      if (currentPath.startsWith('/admin')) {
        setCurrentTab('admin');
        if (currentPath === '/admin/pandals') {
          setCurrentAdminTab('pandals');
        } else if (currentPath === '/admin/pandals/new') {
          setCurrentAdminTab('new-pandal');
        } else if (currentPath.startsWith('/admin/pandals/') && currentPath.endsWith('/edit')) {
          const editId = currentPath.replace('/admin/pandals/', '').replace('/edit', '').trim();
          setCurrentAdminTab('edit-pandal');
          databaseService.getPandals().then((all) => {
            const match = all.find((p) => p.id === editId);
            if (match) setEditingPandal(match);
          });
        } else if (currentPath === '/admin/votes') {
          setCurrentAdminTab('votes');
        } else if (currentPath === '/admin/users') {
          setCurrentAdminTab('users');
        } else {
          setCurrentAdminTab('dashboard');
        }
      } else if (currentPath.startsWith('/pandals/') && currentPath.length > 9) {
        const pid = currentPath.replace('/pandals/', '').trim();
        setPandalDetailsId(pid);
        setCurrentTab('pandals');
      } else if (currentPath === '/pandals') {
        setPandalDetailsId(null);
        setCurrentTab('pandals');
      } else if (currentPath === '/categories') {
        setPandalDetailsId(null);
        setCurrentTab('categories');
      } else if (currentPath === '/leaderboard') {
        setPandalDetailsId(null);
        setCurrentTab('leaderboard');
      } else if (currentPath === '/my-votes') {
        setPandalDetailsId(null);
        setCurrentTab('my-votes');
      } else if (currentPath === '/about') {
        setPandalDetailsId(null);
        setCurrentTab('about');
      } else if (currentPath === '/login') {
        setPandalDetailsId(null);
        setCurrentTab('login');
      } else if (currentPath === '/signup') {
        setPandalDetailsId(null);
        setCurrentTab('signup');
      } else if (currentPath === '/profile') {
        setPandalDetailsId(null);
        setCurrentTab('profile');
      } else if (currentPath === '/' || currentPath === '') {
        setPandalDetailsId(null);
        setCurrentTab('home');
      } else {
        setPandalDetailsId(null);
        setCurrentTab('404');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [refreshPandalsData]);

  // Compute user voted items directly from real database storage
  const [userVotedIds, setUserVotedIds] = useState<string[]>([]);
  const [myVotedItems, setMyVotedItems] = useState<{ pandal: Pandal; voteDate: string }[]>([]);

  const refreshUserVotes = useCallback(async () => {
    if (!currentUser) {
      setUserVotedIds([]);
      setMyVotedItems([]);
      return;
    }
    const items = await databaseService.getUserVotes(currentUser.id);
    setMyVotedItems(items);
    setUserVotedIds(items.map((i) => i.pandal.id));
  }, [currentUser]);

  useEffect(() => {
    refreshUserVotes();
  }, [currentUser, pandals, refreshUserVotes]);

  // Total votes count across platform
  const totalVotesCount = useMemo(() => {
    return pandals.reduce((sum, p) => sum + (p.voteCount || 0), 0);
  }, [pandals]);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    pandals.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts as Record<CategoryId, number>;
  }, [pandals]);

  // Handle Tab changes with URL synchronization
  const handleSelectTab = useCallback((tab: TabType) => {
    setCurrentTab(tab);
    setPandalDetailsId(null);
    const targetUrl = tab === 'home' ? '/' : `/${tab}`;
    if (window.location.pathname !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Handle Admin Tab change with URL synchronization
  const handleSelectAdminTab = useCallback((adminTab: AdminTab) => {
    setCurrentAdminTab(adminTab);
    const targetUrl =
      adminTab === 'dashboard'
        ? '/admin'
        : adminTab === 'pandals'
        ? '/admin/pandals'
        : adminTab === 'new-pandal'
        ? '/admin/pandals/new'
        : adminTab === 'edit-pandal'
        ? (editingPandal ? `/admin/pandals/${editingPandal.id}/edit` : '/admin/pandals')
        : adminTab === 'votes'
        ? '/admin/votes'
        : adminTab === 'users'
        ? '/admin/users'
        : `/admin/${adminTab}`;

    if (window.location.pathname !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [editingPandal]);

  // Open Details Page and update route to /pandals/:id
  const handleOpenDetails = useCallback((pandal: Pandal) => {
    setPandalDetailsId(pandal.id);
    const targetUrl = `/pandals/${pandal.id}`;
    if (window.location.pathname !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Search query and navigate to Explorer
  const handleSearchFromHome = useCallback((query: string) => {
    setSearchFilterQuery(query);
    setSelectedCategoryFilter('all');
    setCurrentTab('pandals');
    setPandalDetailsId(null);
    window.history.pushState({}, '', '/pandals');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Switch category and navigate to Explorer
  const handleSelectCategoryFromHome = useCallback((categoryId: CategoryId) => {
    setSelectedCategoryFilter(categoryId);
    setSearchFilterQuery('');
    setCurrentTab('pandals');
    setPandalDetailsId(null);
    window.history.pushState({}, '', '/pandals');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Toggle Audio
  const handleToggleAudio = () => {
    const muted = festiveAudio.toggleMute();
    setIsMuted(muted);
    if (!muted) {
      festiveAudio.playDhakBeat();
      showToast('🪔 ঢাকের বাদ্যি সক্রিয় করা হয়েছে!', 'info');
    } else {
      showToast('শব্দ নিঃশব্দ করা হয়েছে।', 'info');
    }
  };

  // Perform actual vote casting against Database with duplicate prevention
  const executeVote = async (user: User, pandal: Pandal) => {
    setIsVotingInProgress(true);
    showToast('ভোট নেওয়া হচ্ছে...', 'info');

    try {
      const result = await databaseService.castVote(user.id, pandal.id);

      if (result.success) {
        // Trigger festive celebration confetti
        try {
          confetti({
            particleCount: 90,
            spread: 75,
            origin: { y: 0.6 },
            colors: ['#D4AF37', '#A81C28', '#FF334B', '#FFE082', '#FFFFFF']
          });
        } catch (e) {
          console.warn('Confetti error', e);
        }

        // Play festive conch & drum celebration sound
        festiveAudio.playVoteCelebration();

        // Refresh database pandals state & user votes
        await refreshPandalsData();
        await refreshUserVotes();

        showToast(result.message, 'success');
      } else {
        showToast(result.message, 'warning');
      }
    } catch (err) {
      console.error('Voting error', err);
      showToast('দুঃখিত, আপনার ভোটটি নেওয়া যায়নি। আবার চেষ্টা করুন।', 'warning');
    } finally {
      setIsVotingInProgress(false);
    }
  };

  // Cast Vote with Login verification
  const handleVote = (pandal: Pandal) => {
    if (!currentUser) {
      setPendingVotePandal(pandal);
      setIsLoginPromptOpen(true);
      showToast('ভোট দিতে আগে লগ ইন করুন।', 'warning');
      return;
    }
    executeVote(currentUser, pandal);
  };

  // Handle Login Success
  const handleLoginSuccess = async (user: User) => {
    setCurrentUser(user);
    showToast(`স্বাগতম, ${user.name}! আপনি সফলভাবে লগ ইন করেছেন।`, 'success');

    if (pendingVotePandal) {
      const targetPandal = pendingVotePandal;
      setPendingVotePandal(null);
      await executeVote(user, targetPandal);
      handleOpenDetails(targetPandal);
    } else if (user.role === 'admin') {
      handleSelectTab('admin');
    } else {
      handleSelectTab('profile');
    }
  };

  // Handle Signup Success
  const handleSignupSuccess = async (user: User) => {
    setCurrentUser(user);
    showToast(`অভিনন্দন ${user.name}! আপনার অ্যাকাউন্ট তৈরি হয়েছে।`, 'success');

    if (pendingVotePandal) {
      const targetPandal = pendingVotePandal;
      setPendingVotePandal(null);
      await executeVote(user, targetPandal);
      handleOpenDetails(targetPandal);
    } else {
      handleSelectTab('profile');
    }
  };

  // Handle Logout
  const handleLogout = () => {
    authService.logout();
    setCurrentUser(null);
    showToast('সফলভাবে লগ আউট করা হয়েছে।', 'info');
    if (currentTab === 'profile' || currentTab === 'my-votes' || currentTab === 'admin') {
      handleSelectTab('home');
    }
  };

  // =========================================================================
  // ADMIN PANEL ROUTING & ACCESS CONTROL
  // =========================================================================
  if (currentTab === 'admin') {
    const isAuthorizedAdmin = currentUser && currentUser.role === 'admin';

    if (!isAuthorizedAdmin) {
      return (
        <div className="alpana-bg min-h-screen flex flex-col">
          {/* Toast Notification */}
          {toast && (
            <div className="toast-container">
              <div className="toast-card" style={{ borderColor: '#FFC107', background: '#3B151A' }}>
                <Heart size={22} color="#FF808C" fill="#A81C28" />
                <div style={{ fontSize: '0.95rem', fontWeight: '700' }}>{toast.message}</div>
                <button onClick={() => setToast(null)} style={{ background: 'none', border: 'none', color: '#FFE082' }}>
                  <X size={16} />
                </button>
              </div>
            </div>
          )}

          <Navbar
            currentTab={currentTab}
            onSelectTab={handleSelectTab}
            currentUser={currentUser}
            onOpenQuickVoteModal={() => setIsQuickVoteOpen(true)}
            onNavigateLogin={() => handleSelectTab('login')}
            onNavigateSignup={() => handleSelectTab('signup')}
            onNavigateProfile={() => handleSelectTab('profile')}
            onLogout={handleLogout}
            isMuted={isMuted}
            onToggleAudio={handleToggleAudio}
            totalVotesCount={totalVotesCount}
          />

          <main style={{ flex: 1 }}>
            <AdminAccessDenied
              onNavigateHome={() => handleSelectTab('home')}
              onNavigateLogin={() => handleSelectTab('login')}
              isLoggedIn={Boolean(currentUser)}
            />
          </main>

          <Footer onSelectTab={handleSelectTab} />
        </div>
      );
    }

    // Authorized Admin View
    return (
      <div className="alpana-bg min-h-screen flex flex-col">
        {/* Toast */}
        {toast && (
          <div className="toast-container">
            <div className="toast-card">
              <Sparkles size={22} color="#FFD54F" />
              <div style={{ fontSize: '0.95rem', fontWeight: '700' }}>{toast.message}</div>
              <button onClick={() => setToast(null)} style={{ background: 'none', border: 'none', color: '#FFE082' }}>
                <X size={16} />
              </button>
            </div>
          </div>
        )}

        <AdminLayout
          currentAdminUser={currentUser}
          currentAdminTab={currentAdminTab}
          editingPandal={editingPandal}
          onSelectAdminTab={handleSelectAdminTab}
          onEditPandal={(pandal) => {
            setEditingPandal(pandal);
            setCurrentAdminTab('edit-pandal');
            const targetUrl = `/admin/pandals/${pandal.id}/edit`;
            if (window.location.pathname !== targetUrl) {
              window.history.pushState({}, '', targetUrl);
            }
          }}
          onViewPublicPandal={(pandal) => {
            setCurrentTab('pandals');
            handleOpenDetails(pandal);
          }}
          onNavigateHome={() => handleSelectTab('home')}
          onLogout={handleLogout}
          onShowToast={showToast}
        />
      </div>
    );
  }

  // =========================================================================
  // PUBLIC WEBSITE ROUTING
  // =========================================================================
  return (
    <div className="alpana-bg min-h-screen flex flex-col">
      {/* Falling Shiuli flowers & golden particle canvas */}
      <ShiuliParticles active={true} />

      {/* Global Toast Notification */}
      {toast && (
        <div className="toast-container">
          <div
            className="toast-card"
            style={{
              borderColor: toast.type === 'warning' ? '#FFC107' : 'var(--color-gold)',
              background: toast.type === 'warning' ? '#3B151A' : 'var(--color-burgundy)'
            }}
          >
            {toast.type === 'success' ? (
              <Sparkles size={22} color="#FFD54F" style={{ flexShrink: 0 }} />
            ) : (
              <Heart size={22} color="#FF808C" fill="#A81C28" style={{ flexShrink: 0 }} />
            )}
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.95rem', fontWeight: '700', lineHeight: '1.4' }}>
                {toast.message}
              </div>
            </div>
            <button
              onClick={() => setToast(null)}
              style={{ background: 'none', border: 'none', color: '#FFE082', cursor: 'pointer', padding: '2px' }}
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Responsive Sticky Header */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={handleSelectTab}
        currentUser={currentUser}
        onOpenQuickVoteModal={() => setIsQuickVoteOpen(true)}
        onNavigateLogin={() => handleSelectTab('login')}
        onNavigateSignup={() => handleSelectTab('signup')}
        onNavigateProfile={() => handleSelectTab('profile')}
        onLogout={handleLogout}
        isMuted={isMuted}
        onToggleAudio={handleToggleAudio}
        totalVotesCount={totalVotesCount}
      />

      {/* Main Views Routing */}
      <main style={{ flex: 1 }}>
        {/* Loading Database State Banner if initial load is processing */}
        {isLoadingPandals && pandals.length === 0 ? (
          <div className="section-wrapper" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <Loader2 className="animate-spin" size={38} color="var(--color-gold)" style={{ margin: '0 auto 1rem' }} />
              <h2 className="font-bengali-title" style={{ fontSize: '1.6rem', color: 'var(--color-burgundy)' }}>
                প্যান্ডেল খোঁজা হচ্ছে...
              </h2>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
                ডাটাবেজ থেকে শারদীয়া ২০২৬-এর সেরা প্যান্ডেলসমূহ লোড করা হচ্ছে
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* If a specific pandal route /pandals/:id is active, render PandalDetailsPage */}
            {pandalDetailsId ? (
              <PandalDetailsPage
                pandalId={pandalDetailsId}
                allPandals={pandals}
                userVotedIds={userVotedIds}
                onVote={handleVote}
                onNavigatePandals={() => {
                  setPandalDetailsId(null);
                  handleSelectTab('pandals');
                }}
                onNavigateHome={() => {
                  setPandalDetailsId(null);
                  handleSelectTab('home');
                }}
                onSelectPandal={(p) => {
                  handleOpenDetails(p);
                }}
              />
            ) : (
              <>
                {currentTab === 'home' && (
                  <>
                    {/* 1. Hero Section */}
                    <Hero
                      onExplorePandals={() => handleSelectTab('pandals')}
                      onOpenVoting={() => setIsQuickVoteOpen(true)}
                      totalPandals={pandals.length}
                      totalVotes={totalVotesCount}
                    />

                    {/* 2. Quick Discovery & Instant Search Bar */}
                    <QuickDiscoveryBar
                      onSearch={handleSearchFromHome}
                      onFindNearby={() => {
                        const el = document.getElementById('btn-find-nearby-pandals');
                        el?.scrollIntoView({ behavior: 'smooth' });
                        el?.click();
                      }}
                      onSelectTrending={() => handleSelectCategoryFromHome('trending')}
                      onNavigateLeaderboard={() => handleSelectTab('leaderboard')}
                    />

                    {/* 3. Section 1: Featured Curated Pandals (✨ বিশেষভাবে নির্বাচিত পুজো) */}
                    <FeaturedSection
                      pandals={pandals}
                      userVotedIds={userVotedIds}
                      onViewDetails={handleOpenDetails}
                      onVote={handleVote}
                      onShare={(p) => setActiveSharePandal(p)}
                      onViewAll={() => handleSelectCategoryFromHome('all')}
                    />

                    {/* 4. Section 2: Trending Now (🔥 এখন যেসব পুজোয় ভিড় জমছে) */}
                    <TrendingSection
                      pandals={pandals}
                      userVotedIds={userVotedIds}
                      onViewDetails={handleOpenDetails}
                      onVote={handleVote}
                      onShare={(p) => setActiveSharePandal(p)}
                      onViewAll={() => handleSelectCategoryFromHome('trending')}
                    />

                    {/* 5. Section 3: People's Choice Top Voted (🏆 জনতার পছন্দের সেরা পুজো) */}
                    <TopVotedSection
                      pandals={pandals}
                      userVotedIds={userVotedIds}
                      onViewDetails={handleOpenDetails}
                      onVote={handleVote}
                      onShare={(p) => setActiveSharePandal(p)}
                      onViewLeaderboard={() => handleSelectTab('leaderboard')}
                    />

                    {/* 6. Section 4: Puja Creative Categories (🌺 পুজোর নানা রূপ) */}
                    <CategorySection
                      onSelectCategory={handleSelectCategoryFromHome}
                      pandalCounts={categoryCounts}
                    />

                    {/* 7. Section 5: Geolocation Nearby Finder (📍 আপনার আশেপাশের পুজো) */}
                    <NearbySection
                      pandals={pandals}
                      userVotedIds={userVotedIds}
                      onViewDetails={handleOpenDetails}
                      onVote={handleVote}
                      onShare={(p) => setActiveSharePandal(p)}
                      onOpenMap={() => setIsMapModalOpen(true)}
                    />

                    {/* 8. Section 6: How Voting Works (কীভাবে ভোট দেবেন?) */}
                    <HowVotingWorks />

                    {/* 9. Section 7: Live Leaderboard CTA Banner (কে এগিয়ে? কে হতে চলেছে এবারের সেরা?) */}
                    <LeaderboardBanner
                      onNavigateLeaderboard={() => handleSelectTab('leaderboard')}
                    />

                    {/* 10. Section 8: Voting Trust & Security (🛡️ ভোট সম্পর্কে) */}
                    <TrustSection />
                  </>
                )}

                {currentTab === 'pandals' && (
                  <PandalExplorer
                    pandals={pandals}
                    userVotedIds={userVotedIds}
                    initialCategory={selectedCategoryFilter}
                    initialSearchQuery={searchFilterQuery}
                    onViewDetails={handleOpenDetails}
                    onVote={handleVote}
                    onShare={(p) => setActiveSharePandal(p)}
                    onOpenMapModal={() => setIsMapModalOpen(true)}
                  />
                )}

                {currentTab === 'categories' && (
                  <div className="section-wrapper" style={{ paddingTop: '2.5rem' }}>
                    <div className="app-container">
                      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h1 className="font-bengali-title" style={{ fontSize: '2.5rem', color: 'var(--color-burgundy)', marginBottom: '0.5rem' }}>
                          🌺 পুজোর নানা রূপ ও সৃজনশীল বিভাগ
                        </h1>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem' }}>
                          যেকোনো একটি বিভাগে ক্লিক করে সেই ঘরানার সকল প্যান্ডেল ব্রাউজ করুন
                        </p>
                      </div>
                      <CategorySection
                        onSelectCategory={handleSelectCategoryFromHome}
                        pandalCounts={categoryCounts}
                      />
                    </div>
                  </div>
                )}

                {currentTab === 'leaderboard' && (
                  <Leaderboard
                    pandals={pandals}
                    userVotedIds={userVotedIds}
                    currentUser={currentUser}
                    onViewDetails={handleOpenDetails}
                    onVote={handleVote}
                    onSharePandal={(p) => setActiveSharePandal(p)}
                    onRefresh={refreshPandalsData}
                    onNavigateLogin={() => handleSelectTab('login')}
                    onNavigatePandals={() => handleSelectTab('pandals')}
                    onShowToast={showToast}
                  />
                )}

                {currentTab === 'my-votes' && (
                  <MyVotes
                    currentUser={currentUser}
                    votedItems={myVotedItems}
                    onViewDetails={handleOpenDetails}
                    onExploreMore={() => handleSelectTab('pandals')}
                    onShareBallot={() => {
                      showToast('আপনার ভোটিং রেকর্ড লিঙ্ক কপি হয়েছে!', 'success');
                    }}
                    onNavigateLogin={() => handleSelectTab('login')}
                  />
                )}

                {currentTab === 'login' && (
                  <LoginPage
                    onLoginSuccess={handleLoginSuccess}
                    onNavigateSignup={() => handleSelectTab('signup')}
                    onNavigateHome={() => handleSelectTab('home')}
                    returnPandalName={pendingVotePandal?.name}
                  />
                )}

                {currentTab === 'signup' && (
                  <SignupPage
                    onSignupSuccess={handleSignupSuccess}
                    onNavigateLogin={() => handleSelectTab('login')}
                    onNavigateHome={() => handleSelectTab('home')}
                  />
                )}

                {currentTab === 'profile' && (
                  <UserProfilePage
                    currentUser={currentUser}
                    votedPandalsCount={myVotedItems.length}
                    onLogout={handleLogout}
                    onNavigateMyVotes={() => handleSelectTab('my-votes')}
                    onNavigatePandals={() => handleSelectTab('pandals')}
                    onNavigateLogin={() => handleSelectTab('login')}
                  />
                )}

                {currentTab === 'about' && <AboutUs />}

                {currentTab === '404' && (
                  <NotFoundPage
                    onNavigateHome={() => handleSelectTab('home')}
                    onNavigatePandals={() => handleSelectTab('pandals')}
                  />
                )}
              </>
            )}
          </>
        )}
      </main>

      {/* Mobile Bottom Thumb Navigation */}
      {!pandalDetailsId && (
        <MobileBottomNav
          currentTab={currentTab}
          onSelectTab={handleSelectTab}
          currentUser={currentUser}
          onNavigateLogin={() => handleSelectTab('login')}
          onNavigateProfile={() => handleSelectTab('profile')}
          onLogout={handleLogout}
          isMuted={isMuted}
          onToggleAudio={handleToggleAudio}
        />
      )}

      {/* Cultural Footer */}
      <Footer onSelectTab={handleSelectTab} />

      {/* Login Prompt Modal when unauthenticated user attempts to vote */}
      {isLoginPromptOpen && (
        <LoginPromptModal
          pandal={pendingVotePandal}
          onLogin={() => {
            setIsLoginPromptOpen(false);
            handleSelectTab('login');
          }}
          onSignup={() => {
            setIsLoginPromptOpen(false);
            handleSelectTab('signup');
          }}
          onClose={() => setIsLoginPromptOpen(false)}
        />
      )}

      {/* Share Modal Dialog */}
      {activeSharePandal && (
        <ShareModal
          pandal={activeSharePandal}
          onClose={() => setActiveSharePandal(null)}
        />
      )}

      {/* Quick Vote Modal */}
      {isQuickVoteOpen && (
        <QuickVoteModal
          pandals={pandals}
          userVotedIds={userVotedIds}
          onVote={handleVote}
          onClose={() => setIsQuickVoteOpen(false)}
        />
      )}

      {/* Interactive Map Modal */}
      {isMapModalOpen && (
        <InteractiveMapModal
          pandals={pandals}
          onViewDetails={handleOpenDetails}
          onClose={() => setIsMapModalOpen(false)}
        />
      )}
    </div>
  );
}

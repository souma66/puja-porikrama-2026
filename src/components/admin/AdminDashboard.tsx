import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Pandal, VoteRecord, AdminTab } from '../../types';
import { databaseService } from '../../services/databaseService';
import {
  Compass,
  Heart,
  Users,
  Sparkles,
  Flame,
  Plus,
  Trophy,
  Clock,
  Calendar,
  Download,
  RotateCw,
  Search,
  MapPin,
  ExternalLink,
  Edit3,
  AlertCircle,
  Loader2,
  TrendingUp,
  BarChart3,
  UserCheck,
  UserX
} from 'lucide-react';
import { toBengaliNumerals } from '../../services/geoService';

interface AdminDashboardProps {
  onSelectAdminTab: (tab: AdminTab) => void;
  onEditPandal: (pandal: Pandal) => void;
  onViewPublicPandal: (pandal: Pandal) => void;
}

type DateRangeFilter = 'today' | '7days' | '30days' | 'all' | 'custom';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onSelectAdminTab,
  onEditPandal,
  onViewPublicPandal
}) => {
  // Loading and error states
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastRefreshedAt, setLastRefreshedAt] = useState<Date>(new Date());

  // Core data states
  const [pandals, setPandals] = useState<Pandal[]>([]);
  const [allVotes, setAllVotes] = useState<VoteRecord[]>([]);
  const [usersDetailed, setUsersDetailed] = useState<{ user: any; voteCount: number }[]>([]);

  // Date range filter
  const [dateRange, setDateRange] = useState<DateRangeFilter>('all');
  const [customStartDate, setCustomStartDate] = useState<string>('');
  const [customEndDate, setCustomEndDate] = useState<string>('');

  // Performance table search & filters
  const [performanceSearch, setPerformanceSearch] = useState('');
  const [selectedPerformanceCategory, setSelectedPerformanceCategory] = useState('all');
  const [selectedPerformanceArea, setSelectedPerformanceArea] = useState('all');
  const [selectedPerformanceFeatured, setSelectedPerformanceFeatured] = useState('all');
  const [selectedPerformanceTrending, setSelectedPerformanceTrending] = useState('all');

  // Load all analytics data from database
  const loadDashboardData = useCallback(async () => {
    try {
      setError(null);
      const [fetchedPandals, fetchedVotes, fetchedUsers] = await Promise.all([
        databaseService.getPandals(),
        databaseService.getAllVotesDetailed(),
        databaseService.getAllUsersDetailed()
      ]);

      setPandals(fetchedPandals);
      setAllVotes(fetchedVotes);
      setUsersDetailed(fetchedUsers);
      setLastRefreshedAt(new Date());
    } catch (err) {
      console.error('Failed to load admin dashboard analytics', err);
      setError('তথ্য লোড করা যাচ্ছে না। আবার চেষ্টা করুন।');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadDashboardData();
  };

  // Filter votes according to selected Date Range
  const filteredVotes = useMemo(() => {
    if (dateRange === 'all') return allVotes;

    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

    return allVotes.filter((v) => {
      const voteTime = new Date(v.createdAt).getTime();

      if (dateRange === 'today') {
        return voteTime >= startOfToday;
      } else if (dateRange === '7days') {
        const sevenDaysAgo = now.getTime() - 7 * 24 * 60 * 60 * 1000;
        return voteTime >= sevenDaysAgo;
      } else if (dateRange === '30days') {
        const thirtyDaysAgo = now.getTime() - 30 * 24 * 60 * 60 * 1000;
        return voteTime >= thirtyDaysAgo;
      } else if (dateRange === 'custom') {
        const start = customStartDate ? new Date(customStartDate).getTime() : 0;
        const end = customEndDate ? new Date(customEndDate).getTime() + 24 * 60 * 60 * 1000 - 1 : Infinity;
        return voteTime >= start && voteTime <= end;
      }
      return true;
    });
  }, [allVotes, dateRange, customStartDate, customEndDate]);

  // Compute Total Votes (All time or Filtered)
  const totalVotesCount = allVotes.length > 0 ? allVotes.length : pandals.reduce((sum, p) => sum + (p.voteCount || 0), 0);

  // Featured and Trending counts
  const featuredCount = pandals.filter((p) => Boolean(p.featured)).length;
  const trendingCount = pandals.filter((p) => Boolean(p.trending)).length;

  // Top #1 Pandal
  const sortedPandalsByVotes = useMemo(() => {
    return [...pandals].sort((a, b) => (b.voteCount || 0) - (a.voteCount || 0));
  }, [pandals]);

  const top1Pandal = sortedPandalsByVotes.length > 0 ? sortedPandalsByVotes[0] : null;

  // Top 10 Pandals
  const top10Pandals = useMemo(() => {
    return sortedPandalsByVotes.slice(0, 10);
  }, [sortedPandalsByVotes]);

  // Category Analytics Breakdown
  const categoryAnalytics = useMemo(() => {
    const categories = [
      { id: 'best_theme', name: 'সেরা থিম', icon: '🎨' },
      { id: 'best_traditional', name: 'সেরা সাবেকিয়ানা', icon: '🏛️' },
      { id: 'best_lighting', name: 'সেরা আলোকসজ্জা', icon: '💡' },
      { id: 'best_decor', name: 'সেরা সাজসজ্জা', icon: '🌸' },
      { id: 'best_concept', name: 'সেরা ভাবনা', icon: '💭' },
      { id: 'award_winner', name: 'পুরস্কারপ্রাপ্ত', icon: '👑' }
    ];

    return categories.map((cat) => {
      const categoryPandals = pandals.filter((p) => p.category === cat.id);
      const pandalCount = categoryPandals.length;
      const votes = categoryPandals.reduce((sum, p) => sum + (p.voteCount || 0), 0);
      const sharePct = totalVotesCount > 0 ? Math.round((votes / totalVotesCount) * 100) : 0;

      return {
        ...cat,
        pandalCount,
        votes,
        sharePct
      };
    });
  }, [pandals, totalVotesCount]);

  // Area Analytics Breakdown (Top 6 Areas by Votes)
  const areaAnalytics = useMemo(() => {
    const areaMap: Record<string, { pandalCount: number; votes: number }> = {};

    pandals.forEach((p) => {
      const area = p.area || 'অন্যান্য এলাকা';
      if (!areaMap[area]) {
        areaMap[area] = { pandalCount: 0, votes: 0 };
      }
      areaMap[area].pandalCount += 1;
      areaMap[area].votes += p.voteCount || 0;
    });

    return Object.entries(areaMap)
      .map(([area, data]) => ({
        area,
        pandalCount: data.pandalCount,
        votes: data.votes,
        percentage: totalVotesCount > 0 ? Math.round((data.votes / totalVotesCount) * 100) : 0
      }))
      .sort((a, b) => b.votes - a.votes)
      .slice(0, 8);
  }, [pandals, totalVotesCount]);

  // User Activity Analytics
  const userActivity = useMemo(() => {
    const totalUsers = usersDetailed.length;
    const activeVoters = usersDetailed.filter((u) => u.voteCount > 0).length;
    const inactiveUsers = totalUsers - activeVoters;
    const totalCastedVotes = allVotes.length;
    const avgVotesPerActiveVoter = activeVoters > 0 ? (totalCastedVotes / activeVoters).toFixed(1) : '০';
    const participationRate = totalUsers > 0 ? Math.round((activeVoters / totalUsers) * 100) : 0;

    return {
      totalUsers,
      activeVoters,
      inactiveUsers,
      avgVotesPerActiveVoter,
      participationRate
    };
  }, [usersDetailed, allVotes]);

  // Timeline / Daily Voting Chart Data
  const votingTimelineData = useMemo(() => {
    if (filteredVotes.length === 0) return [];

    // Group votes by formatted date string
    const map: Record<string, number> = {};
    const sorted = [...filteredVotes].sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );

    sorted.forEach((v) => {
      const d = new Date(v.createdAt);
      let key = '';
      if (dateRange === 'today') {
        const hour = d.getHours();
        key = `${toBengaliNumerals(hour)}:০০`;
      } else {
        key = d.toLocaleDateString('bn-BD', { day: 'numeric', month: 'short' });
      }
      map[key] = (map[key] || 0) + 1;
    });

    const entries = Object.entries(map);
    const maxVal = Math.max(...entries.map(([, count]) => count), 1);

    return entries.map(([label, count]) => ({
      label,
      count,
      heightPct: Math.round((count / maxVal) * 100)
    }));
  }, [filteredVotes, dateRange]);

  // Unique Areas list for table filtering
  const uniqueAreas = useMemo(() => {
    const areas = new Set(pandals.map((p) => p.area).filter(Boolean));
    return Array.from(areas);
  }, [pandals]);

  // Filtered Pandal Performance Table Data
  const filteredPerformancePandals = useMemo(() => {
    return pandals.filter((p) => {
      const q = performanceSearch.toLowerCase().trim();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.area.toLowerCase().includes(q) ||
        p.theme.toLowerCase().includes(q);

      const matchCategory =
        selectedPerformanceCategory === 'all' || p.category === selectedPerformanceCategory;
      const matchArea = selectedPerformanceArea === 'all' || p.area === selectedPerformanceArea;
      const matchFeatured =
        selectedPerformanceFeatured === 'all' ||
        (selectedPerformanceFeatured === 'yes' ? p.featured : !p.featured);
      const matchTrending =
        selectedPerformanceTrending === 'all' ||
        (selectedPerformanceTrending === 'yes' ? p.trending : !p.trending);

      return matchSearch && matchCategory && matchArea && matchFeatured && matchTrending;
    });
  }, [
    pandals,
    performanceSearch,
    selectedPerformanceCategory,
    selectedPerformanceArea,
    selectedPerformanceFeatured,
    selectedPerformanceTrending
  ]);

  // CSV Export Handler (Sanitized, legitimate votes only)
  const handleExportVotesCSV = () => {
    if (allVotes.length === 0) {
      alert('ডাউনলোড করার মতো কোনো ভোটিং ডাটা নেই।');
      return;
    }

    const headers = ['Vote_ID', 'Pandal_Name', 'Area', 'Category', 'Voter_Name', 'Date', 'Time'];
    const rows = allVotes.map((v) => {
      const d = new Date(v.createdAt);
      const dateStr = d.toISOString().split('T')[0];
      const timeStr = d.toTimeString().split(' ')[0];
      return [
        `"${v.id}"`,
        `"${(v.pandalName || '').replace(/"/g, '""')}"`,
        `"${(v.area || '').replace(/"/g, '""')}"`,
        `"${(v.categoryName || '').replace(/"/g, '""')}"`,
        `"${(v.userName || 'Anonymous').replace(/"/g, '""')}"`,
        `"${dateStr}"`,
        `"${timeStr}"`
      ];
    });

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `pujo_2026_votes_report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Render Loading State
  if (isLoading) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '400px',
          gap: '1rem',
          background: '#FFF',
          borderRadius: 'var(--radius-xl)',
          padding: '3rem',
          border: '1.5px solid var(--color-cream-border)'
        }}
      >
        <Loader2 size={36} className="animate-spin" color="var(--color-crimson)" />
        <h3 className="font-bengali-title" style={{ fontSize: '1.4rem', color: 'var(--color-burgundy)' }}>
          তথ্য লোড হচ্ছে...
        </h3>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
          ডাটাবেজ থেকে রিয়েল-টাইম মেট্রিক্স ও ভোটিং অ্যানালিটিক্স সংগৃহীত হচ্ছে
        </p>
      </div>
    );
  }

  // Render Error State
  if (error) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '350px',
          gap: '1.25rem',
          background: '#FFF',
          borderRadius: 'var(--radius-xl)',
          padding: '3rem',
          border: '2px solid #FFCDD2',
          textAlign: 'center'
        }}
      >
        <AlertCircle size={44} color="#C62828" />
        <h3 className="font-bengali-title" style={{ fontSize: '1.5rem', color: '#C62828' }}>
          {error}
        </h3>
        <button
          className="btn-hero-primary"
          style={{ display: 'inline-flex', padding: '0.65rem 1.5rem', fontSize: '0.95rem' }}
          onClick={loadDashboardData}
        >
          <RotateCw size={16} />
          <span>আবার চেষ্টা করুন</span>
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
      {/* 1. Header Banner & Quick Action Buttons */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.25rem',
          background: 'linear-gradient(135deg, #4A0E17 0%, #2A060C 100%)',
          border: '2px solid var(--color-gold)',
          borderRadius: 'var(--radius-xl)',
          padding: '2rem 1.75rem',
          color: '#FFF',
          boxShadow: 'var(--shadow-lg)'
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.35rem' }}>
            <span
              style={{
                background: 'rgba(212, 175, 55, 0.2)',
                color: '#FFE082',
                border: '1px solid var(--color-gold)',
                fontSize: '0.78rem',
                fontWeight: 800,
                padding: '0.15rem 0.65rem',
                borderRadius: 'var(--radius-full)'
              }}
            >
              🛡️ সুরক্ষিত প্রশাসনিক নিয়ন্ত্রণ
            </span>
            <span style={{ fontSize: '0.78rem', color: '#F4E29F' }}>
              • সর্বশেষ আপডেট: {lastRefreshedAt.toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </span>
          </div>
          <h1 className="font-bengali-title" style={{ fontSize: '2.1rem', color: '#FFF' }}>
            পুজো পরিক্রমা — Dashboard
          </h1>
          <p style={{ color: '#F4E29F', fontSize: '0.95rem' }}>
            শারদীয়া দুর্গোৎসব ২০২৬ এর লাইভ ভোটিং অ্যানালিটিক্স, প্যান্ডেল ট্র্যাকিং ও দর্শক জনমত
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
          {/* Refresh Button */}
          <button
            id="btn-admin-refresh-dashboard"
            onClick={handleRefresh}
            disabled={isRefreshing}
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              color: '#FFF',
              padding: '0.65rem 1.1rem',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.9rem',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              cursor: isRefreshing ? 'wait' : 'pointer'
            }}
          >
            <RotateCw size={16} className={isRefreshing ? 'animate-spin' : ''} />
            <span>{isRefreshing ? 'রিফ্রেশ হচ্ছে...' : '🔄 রিফ্রেশ'}</span>
          </button>

          {/* Export CSV Button */}
          <button
            id="btn-admin-export-csv"
            onClick={handleExportVotesCSV}
            style={{
              background: 'rgba(212, 175, 55, 0.25)',
              border: '1px solid var(--color-gold)',
              color: '#FFE082',
              padding: '0.65rem 1.1rem',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.9rem',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              cursor: 'pointer'
            }}
          >
            <Download size={16} />
            <span>⬇️ ভোটের তথ্য ডাউনলোড করুন</span>
          </button>

          {/* Add New Pandal */}
          <button
            id="btn-admin-add-new-pandal"
            className="btn-hero-primary"
            style={{ display: 'inline-flex', padding: '0.65rem 1.25rem', fontSize: '0.9rem' }}
            onClick={() => onSelectAdminTab('new-pandal')}
          >
            <Plus size={18} />
            <span>+ নতুন প্যান্ডেল</span>
          </button>
        </div>
      </div>

      {/* 2. Date Range Filter Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          background: '#FFF',
          border: '1.5px solid var(--color-cream-border)',
          borderRadius: 'var(--radius-lg)',
          padding: '0.85rem 1.25rem',
          boxShadow: 'var(--shadow-sm)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.92rem', color: 'var(--color-burgundy)', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Calendar size={16} color="var(--color-crimson)" /> সময়কাল:
          </span>

          {[
            { id: 'today', label: 'আজ' },
            { id: '7days', label: 'গত ৭ দিন' },
            { id: '30days', label: 'গত ৩০ দিন' },
            { id: 'all', label: 'সব সময়' },
            { id: 'custom', label: 'কাস্টম রেঞ্জ' }
          ].map((tab) => {
            const isSelected = dateRange === tab.id;
            return (
              <button
                key={tab.id}
                id={`btn-filter-date-${tab.id}`}
                onClick={() => setDateRange(tab.id as DateRangeFilter)}
                style={{
                  background: isSelected ? 'var(--color-burgundy)' : 'var(--color-cream-muted)',
                  color: isSelected ? '#FFF' : 'var(--color-text-primary)',
                  border: isSelected ? '1px solid var(--color-gold)' : '1px solid transparent',
                  padding: '0.35rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.85rem',
                  fontWeight: isSelected ? 800 : 600,
                  cursor: 'pointer',
                  transition: 'all 0.15s'
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Custom Date Inputs if Custom selected */}
        {dateRange === 'custom' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <input
              type="date"
              value={customStartDate}
              onChange={(e) => setCustomStartDate(e.target.value)}
              style={{
                padding: '0.35rem 0.65rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-cream-border)',
                fontSize: '0.85rem'
              }}
            />
            <span style={{ color: 'var(--color-text-secondary)' }}>হতে</span>
            <input
              type="date"
              value={customEndDate}
              onChange={(e) => setCustomEndDate(e.target.value)}
              style={{
                padding: '0.35rem 0.65rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-cream-border)',
                fontSize: '0.85rem'
              }}
            />
          </div>
        )}
      </div>

      {/* 3. Six Key Metric Cards (100% Real Database Driven) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.25rem'
        }}
      >
        {/* 🪔 মোট প্যান্ডেল */}
        <div
          onClick={() => onSelectAdminTab('pandals')}
          style={{
            background: '#FFF',
            border: '1.5px solid var(--color-cream-border)',
            borderRadius: 'var(--radius-xl)',
            padding: '1.35rem',
            boxShadow: 'var(--shadow-sm)',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--color-gold)')}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--color-cream-border)')}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', fontWeight: 700 }}>🪔 মোট প্যান্ডেল</span>
            <div style={{ background: '#FFF3E0', color: '#E65100', padding: '0.45rem', borderRadius: '50%' }}>
              <Compass size={18} />
            </div>
          </div>
          <div className="font-bengali-title" style={{ fontSize: '2.3rem', fontWeight: 900, color: 'var(--color-burgundy)', lineHeight: '1.1' }}>
            {toBengaliNumerals(pandals.length)}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--color-crimson)', marginTop: '0.35rem', fontWeight: 700 }}>
            তালিকা পরিচালনা →
          </div>
        </div>

        {/* ❤️ মোট ভোট */}
        <div
          onClick={() => onSelectAdminTab('votes')}
          style={{
            background: '#FFF',
            border: '1.5px solid var(--color-cream-border)',
            borderRadius: 'var(--radius-xl)',
            padding: '1.35rem',
            boxShadow: 'var(--shadow-sm)',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--color-gold)')}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--color-cream-border)')}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', fontWeight: 700 }}>❤️ মোট ভোট</span>
            <div style={{ background: '#FFEBEE', color: '#C62828', padding: '0.45rem', borderRadius: '50%' }}>
              <Heart size={18} fill="#C62828" />
            </div>
          </div>
          <div className="font-bengali-title" style={{ fontSize: '2.3rem', fontWeight: 900, color: '#C62828', lineHeight: '1.1' }}>
            {toBengaliNumerals(totalVotesCount)}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--color-crimson)', marginTop: '0.35rem', fontWeight: 700 }}>
            ভোটিং অডিট লগ →
          </div>
        </div>

        {/* 👥 মোট ব্যবহারকারী */}
        <div
          onClick={() => onSelectAdminTab('users')}
          style={{
            background: '#FFF',
            border: '1.5px solid var(--color-cream-border)',
            borderRadius: 'var(--radius-xl)',
            padding: '1.35rem',
            boxShadow: 'var(--shadow-sm)',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--color-gold)')}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--color-cream-border)')}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', fontWeight: 700 }}>👥 মোট ব্যবহারকারী</span>
            <div style={{ background: '#E8F5E9', color: '#2E7D32', padding: '0.45rem', borderRadius: '50%' }}>
              <Users size={18} />
            </div>
          </div>
          <div className="font-bengali-title" style={{ fontSize: '2.3rem', fontWeight: 900, color: 'var(--color-burgundy)', lineHeight: '1.1' }}>
            {toBengaliNumerals(usersDetailed.length)}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--color-crimson)', marginTop: '0.35rem', fontWeight: 700 }}>
            ব্যবহারকারী তালিকা →
          </div>
        </div>

        {/* ⭐ Featured */}
        <div
          style={{
            background: '#FFF',
            border: '1.5px solid var(--color-cream-border)',
            borderRadius: 'var(--radius-xl)',
            padding: '1.35rem',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', fontWeight: 700 }}>⭐ Featured</span>
            <div style={{ background: '#FFF8E1', color: '#F57F17', padding: '0.45rem', borderRadius: '50%' }}>
              <Sparkles size={18} />
            </div>
          </div>
          <div className="font-bengali-title" style={{ fontSize: '2.3rem', fontWeight: 900, color: '#B8860B', lineHeight: '1.1' }}>
            {toBengaliNumerals(featuredCount)}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)', marginTop: '0.35rem' }}>
            নির্বাচিত মণ্ডপ
          </div>
        </div>

        {/* 🔥 Trending */}
        <div
          style={{
            background: '#FFF',
            border: '1.5px solid var(--color-cream-border)',
            borderRadius: 'var(--radius-xl)',
            padding: '1.35rem',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', fontWeight: 700 }}>🔥 Trending</span>
            <div style={{ background: '#FBE9E7', color: '#D84315', padding: '0.45rem', borderRadius: '50%' }}>
              <Flame size={18} />
            </div>
          </div>
          <div className="font-bengali-title" style={{ fontSize: '2.3rem', fontWeight: 900, color: '#D84315', lineHeight: '1.1' }}>
            {toBengaliNumerals(trendingCount)}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)', marginTop: '0.35rem' }}>
            শীর্ষ ভিড়ের পুজো
          </div>
        </div>

        {/* 🏆 সর্বাধিক ভোটপ্রাপ্ত */}
        <div
          style={{
            background: 'linear-gradient(135deg, #FFFDF9 0%, #FFF8E1 100%)',
            border: '1.5px solid #FFD54F',
            borderRadius: 'var(--radius-xl)',
            padding: '1.35rem',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.9rem', color: '#B8860B', fontWeight: 800 }}>🏆 সর্বাধিক ভোটপ্রাপ্ত</span>
            <div style={{ background: '#FFF8E1', color: '#B8860B', padding: '0.45rem', borderRadius: '50%' }}>
              <Trophy size={18} />
            </div>
          </div>
          <div style={{ fontWeight: 800, color: 'var(--color-burgundy)', fontSize: '1.05rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {top1Pandal ? top1Pandal.name : '—'}
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--color-crimson)', fontWeight: 800, marginTop: '0.25rem' }}>
            {top1Pandal ? `❤️ ${toBengaliNumerals(top1Pandal.voteCount)} টি ভোট` : 'ভোট নেই'}
          </div>
        </div>
      </div>

      {/* 4. Voting Analytics Timeline Chart (📈 ভোটের পরিসংখ্যান) */}
      <div
        style={{
          background: '#FFF',
          border: '1.5px solid var(--color-cream-border)',
          borderRadius: 'var(--radius-xl)',
          padding: '1.75rem',
          boxShadow: 'var(--shadow-sm)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <TrendingUp size={22} color="var(--color-crimson)" />
            <h3 className="font-bengali-title" style={{ fontSize: '1.4rem', color: 'var(--color-burgundy)' }}>
              📈 ভোটের পরিসংখ্যান ও ট্রেন্ড
            </h3>
          </div>
          <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', background: 'var(--color-cream-muted)', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)' }}>
            নির্বাচিত সময়কালে মোট ভোট: <strong style={{ color: 'var(--color-crimson)' }}>{toBengaliNumerals(filteredVotes.length)}</strong> টি
          </span>
        </div>

        {votingTimelineData.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Interactive Bar Chart Visualization */}
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                gap: '0.75rem',
                height: '180px',
                paddingTop: '1rem',
                borderBottom: '2px solid var(--color-cream-border)',
                overflowX: 'auto',
                paddingBottom: '0.5rem'
              }}
            >
              {votingTimelineData.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    flex: '1',
                    minWidth: '42px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.35rem',
                    height: '100%',
                    justifyContent: 'flex-end'
                  }}
                >
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-crimson)' }}>
                    {toBengaliNumerals(item.count)}
                  </span>
                  <div
                    title={`${item.label}: ${item.count} ভোট`}
                    style={{
                      width: '100%',
                      maxWidth: '38px',
                      height: `${Math.max(item.heightPct, 12)}%`,
                      background: 'linear-gradient(180deg, #D4AF37 0%, #A81C28 100%)',
                      borderRadius: '4px 4px 0 0',
                      transition: 'height 0.4s ease'
                    }}
                  />
                  <span style={{ fontSize: '0.72rem', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap' }}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem 1.5rem', color: 'var(--color-text-secondary)', background: 'var(--color-cream-muted)', borderRadius: 'var(--radius-lg)' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📊</div>
            <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>নির্বাচিত সময়কালে কোনো ভোট রেকর্ড পাওয়া যায়নি।</div>
            <div style={{ fontSize: '0.85rem', marginTop: '0.25rem' }}>ফিল্টারে ‘সব সময়’ নির্বাচন করে সমস্ত লাইভ ভোট নিরীক্ষণ করুন।</div>
          </div>
        )}
      </div>

      {/* 5. Two Column Row: Top 10 Pandals & Category Breakdown */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '1.75rem' }}>
        {/* 🏆 ভোটে এগিয়ে থাকা প্যান্ডেল (Top 10) */}
        <div
          style={{
            background: '#FFF',
            border: '1.5px solid var(--color-cream-border)',
            borderRadius: 'var(--radius-xl)',
            padding: '1.75rem',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Trophy size={20} color="var(--color-gold)" />
              <h3 className="font-bengali-title" style={{ fontSize: '1.35rem', color: 'var(--color-burgundy)' }}>
                🏆 ভোটে এগিয়ে থাকা প্যান্ডেল (Top 10)
              </h3>
            </div>
            <button
              onClick={() => onSelectAdminTab('pandals')}
              style={{ background: 'none', border: 'none', color: 'var(--color-crimson)', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer' }}
            >
              সকল দেখুন →
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', maxHeight: '520px', overflowY: 'auto' }}>
            {top10Pandals.map((p, idx) => {
              const sharePct = totalVotesCount > 0 ? ((p.voteCount / totalVotesCount) * 100).toFixed(1) : '০';
              return (
                <div
                  key={p.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    padding: '0.65rem 0.75rem',
                    borderRadius: 'var(--radius-md)',
                    background: idx < 3 ? '#FFFDF7' : 'var(--color-cream-muted)',
                    border: idx < 3 ? '1px solid #FFE082' : '1px solid transparent'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', minWidth: 0 }}>
                    <span style={{ fontSize: '1rem', fontWeight: 900, minWidth: '24px', textAlign: 'center' }}>
                      {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${toBengaliNumerals(idx + 1)}`}
                    </span>
                    <img
                      src={p.heroImage}
                      alt={p.name}
                      style={{ width: '38px', height: '38px', borderRadius: 'var(--radius-md)', objectFit: 'cover', flexShrink: 0 }}
                      onError={(e) => ((e.currentTarget as HTMLImageElement).src = '/pandals/sreebhumi.jpg')}
                    />
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{ fontWeight: 800, color: 'var(--color-burgundy)', fontSize: '0.92rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', cursor: 'pointer' }}
                        onClick={() => onEditPandal(p)}
                        title={p.name}
                      >
                        {p.name}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--color-text-secondary)' }}>
                        📍 {p.area} • {p.categoryName}
                      </div>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontWeight: 800, color: 'var(--color-crimson)', fontSize: '0.92rem' }}>
                      ❤️ {toBengaliNumerals(p.voteCount)}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                      {toBengaliNumerals(sharePct)}% শেয়ার
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 🌺 বিভাগ অনুযায়ী ভোট (Category Analytics) */}
        <div
          style={{
            background: '#FFF',
            border: '1.5px solid var(--color-cream-border)',
            borderRadius: 'var(--radius-xl)',
            padding: '1.75rem',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <BarChart3 size={20} color="var(--color-crimson)" />
            <h3 className="font-bengali-title" style={{ fontSize: '1.35rem', color: 'var(--color-burgundy)' }}>
              🌺 বিভাগ অনুযায়ী ভোট বণ্টন
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {categoryAnalytics.map((cat) => (
              <div
                key={cat.id}
                style={{
                  background: 'var(--color-cream-muted)',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span>{cat.icon}</span>
                    <strong style={{ color: 'var(--color-burgundy)', fontSize: '0.92rem' }}>{cat.name}</strong>
                    <span style={{ fontSize: '0.76rem', color: 'var(--color-text-secondary)' }}>
                      ({toBengaliNumerals(cat.pandalCount)} টি পুজো)
                    </span>
                  </div>
                  <div style={{ fontWeight: 800, color: 'var(--color-crimson)', fontSize: '0.92rem' }}>
                    ❤️ {toBengaliNumerals(cat.votes)} ({toBengaliNumerals(cat.sharePct)}%)
                  </div>
                </div>

                <div style={{ width: '100%', height: '6px', background: '#E2D9D0', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${Math.min(cat.sharePct, 100)}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, #A81C28, #D4AF37)'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 6. Two Column Row: User Activity & Popular Areas */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.75rem' }}>
        {/* 👥 ব্যবহারকারীদের কার্যকলাপ (User Activity) */}
        <div
          style={{
            background: '#FFF',
            border: '1.5px solid var(--color-cream-border)',
            borderRadius: 'var(--radius-xl)',
            padding: '1.75rem',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <Users size={20} color="var(--color-burgundy)" />
            <h3 className="font-bengali-title" style={{ fontSize: '1.35rem', color: 'var(--color-burgundy)' }}>
              👥 ব্যবহারকারীদের কার্যকলাপ
            </h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '1.25rem' }}>
            <div style={{ background: '#E8F5E9', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #C8E6C9' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#2E7D32', fontSize: '0.82rem', fontWeight: 700 }}>
                <UserCheck size={16} /> সক্রিয় ভোটার
              </div>
              <div className="font-bengali-title" style={{ fontSize: '1.8rem', fontWeight: 900, color: '#1B5E20', marginTop: '0.25rem' }}>
                {toBengaliNumerals(userActivity.activeVoters)}
              </div>
              <div style={{ fontSize: '0.76rem', color: '#388E3C' }}>ভোট দিয়েছেন</div>
            </div>

            <div style={{ background: '#FFF3E0', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #FFE0B2' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#E65100', fontSize: '0.82rem', fontWeight: 700 }}>
                <UserX size={16} /> ভোটহীন ব্যবহারকারী
              </div>
              <div className="font-bengali-title" style={{ fontSize: '1.8rem', fontWeight: 900, color: '#BF360C', marginTop: '0.25rem' }}>
                {toBengaliNumerals(userActivity.inactiveUsers)}
              </div>
              <div style={{ fontSize: '0.76rem', color: '#D84315' }}>এখনও ভোট দেননি</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', background: 'var(--color-cream-muted)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--color-text-secondary)' }}>ভোটিং অংশগ্রহণ হার (Turnout):</span>
              <strong style={{ color: 'var(--color-burgundy)' }}>{toBengaliNumerals(userActivity.participationRate)}%</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--color-text-secondary)' }}>সক্রিয় প্রতি ভোটারের গড় ভোট:</span>
              <strong style={{ color: 'var(--color-crimson)' }}>{toBengaliNumerals(userActivity.avgVotesPerActiveVoter)} টি</strong>
            </div>
          </div>
        </div>

        {/* 📍 কোন এলাকায় সবচেয়ে বেশি ভোট? (Popular Areas) */}
        <div
          style={{
            background: '#FFF',
            border: '1.5px solid var(--color-cream-border)',
            borderRadius: 'var(--radius-xl)',
            padding: '1.75rem',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <MapPin size={20} color="var(--color-crimson)" />
            <h3 className="font-bengali-title" style={{ fontSize: '1.35rem', color: 'var(--color-burgundy)' }}>
              📍 কোন এলাকায় সবচেয়ে বেশি ভোট?
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {areaAnalytics.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: 'var(--color-cream-muted)',
                  padding: '0.65rem 0.95rem',
                  borderRadius: 'var(--radius-md)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontWeight: 800, color: 'var(--color-burgundy)', fontSize: '0.92rem' }}>
                    📍 {item.area}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                    ({toBengaliNumerals(item.pandalCount)} টি মণ্ডপ)
                  </span>
                </div>
                <div style={{ fontWeight: 800, color: 'var(--color-crimson)', fontSize: '0.92rem' }}>
                  {toBengaliNumerals(item.votes)} ভোট
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 7. Recent Legitimate Votes Live Feed (❤️ সাম্প্রতিক ভোট) */}
      <div
        style={{
          background: '#FFF',
          border: '1.5px solid var(--color-cream-border)',
          borderRadius: 'var(--radius-xl)',
          padding: '1.75rem',
          boxShadow: 'var(--shadow-sm)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Clock size={20} color="var(--color-crimson)" />
            <h3 className="font-bengali-title" style={{ fontSize: '1.35rem', color: 'var(--color-burgundy)' }}>
              ❤️ সাম্প্রতিক ভোট (সর্বশেষ ১৫টি বৈধ ভোট)
            </h3>
          </div>
          <button
            onClick={() => onSelectAdminTab('votes')}
            style={{ background: 'none', border: 'none', color: 'var(--color-crimson)', fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer' }}
          >
            সম্পূর্ণ লগ দেখুন →
          </button>
        </div>

        {allVotes.length > 0 ? (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ background: 'var(--color-cream-muted)', textAlign: 'left' }}>
                  <th style={{ padding: '0.75rem 1rem', borderRadius: 'var(--radius-md) 0 0 var(--radius-md)' }}>ভোটার</th>
                  <th style={{ padding: '0.75rem 1rem' }}>প্যান্ডেল</th>
                  <th style={{ padding: '0.75rem 1rem' }}>এলাকা</th>
                  <th style={{ padding: '0.75rem 1rem', borderRadius: '0 var(--radius-md) var(--radius-md) 0' }}>তারিখ ও সময়</th>
                </tr>
              </thead>
              <tbody>
                {allVotes.slice(0, 15).map((v) => (
                  <tr key={v.id} style={{ borderBottom: '1px solid var(--color-cream-muted)' }}>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      <strong style={{ color: 'var(--color-burgundy)' }}>{v.userName}</strong>
                    </td>
                    <td style={{ padding: '0.75rem 1rem', fontWeight: 700, color: 'var(--color-crimson)' }}>
                      🌺 {v.pandalName}
                    </td>
                    <td style={{ padding: '0.75rem 1rem', color: 'var(--color-text-secondary)' }}>
                      📍 {v.area || 'কলকাতা'}
                    </td>
                    <td style={{ padding: '0.75rem 1rem', color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
                      {new Date(v.createdAt).toLocaleString('bn-BD', {
                        dateStyle: 'medium',
                        timeStyle: 'short'
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--color-text-secondary)' }}>
            এখনও কোনো ভোটিং রেকর্ড নেই।
          </div>
        )}
      </div>

      {/* 8. Pandal Performance Table (🪔 প্যান্ডেল পারফরম্যান্স) */}
      <div
        style={{
          background: '#FFF',
          border: '1.5px solid var(--color-cream-border)',
          borderRadius: 'var(--radius-xl)',
          padding: '1.75rem',
          boxShadow: 'var(--shadow-sm)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Compass size={22} color="var(--color-burgundy)" />
            <h3 className="font-bengali-title" style={{ fontSize: '1.35rem', color: 'var(--color-burgundy)' }}>
              🪔 প্যান্ডেল পারফরম্যান্স ও স্থিতি নিরীক্ষণ
            </h3>
          </div>
          <span style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
            মোট {toBengaliNumerals(filteredPerformancePandals.length)} টি প্রদর্শিত
          </span>
        </div>

        {/* Filter & Search Bar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem' }}>
          {/* Search Box */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              background: 'var(--color-cream-muted)',
              border: '1px solid var(--color-cream-border)',
              borderRadius: 'var(--radius-md)',
              padding: '0.4rem 0.85rem',
              flex: '1',
              minWidth: '220px'
            }}
          >
            <Search size={16} color="var(--color-text-secondary)" style={{ marginRight: '0.4rem' }} />
            <input
              type="text"
              value={performanceSearch}
              onChange={(e) => setPerformanceSearch(e.target.value)}
              placeholder="প্যান্ডেল খুঁজুন..."
              style={{
                border: 'none',
                outline: 'none',
                background: 'transparent',
                fontSize: '0.9rem',
                width: '100%'
              }}
            />
          </div>

          {/* Category Filter */}
          <select
            value={selectedPerformanceCategory}
            onChange={(e) => setSelectedPerformanceCategory(e.target.value)}
            style={{
              padding: '0.4rem 0.75rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-cream-border)',
              fontSize: '0.85rem',
              background: '#FFF'
            }}
          >
            <option value="all">সব বিভাগ</option>
            <option value="best_theme">সেরা থিম</option>
            <option value="best_traditional">সেরা সাবেকিয়ানা</option>
            <option value="best_lighting">সেরা আলোকসজ্জা</option>
            <option value="best_decor">সেরা সাজসজ্জা</option>
            <option value="best_concept">সেরা ভাবনা</option>
            <option value="award_winner">পুরস্কারপ্রাপ্ত</option>
          </select>

          {/* Area Filter */}
          <select
            value={selectedPerformanceArea}
            onChange={(e) => setSelectedPerformanceArea(e.target.value)}
            style={{
              padding: '0.4rem 0.75rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-cream-border)',
              fontSize: '0.85rem',
              background: '#FFF'
            }}
          >
            <option value="all">সব এলাকা</option>
            {uniqueAreas.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>

          {/* Featured Filter */}
          <select
            value={selectedPerformanceFeatured}
            onChange={(e) => setSelectedPerformanceFeatured(e.target.value)}
            style={{
              padding: '0.4rem 0.75rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-cream-border)',
              fontSize: '0.85rem',
              background: '#FFF'
            }}
          >
            <option value="all">Featured: সকল</option>
            <option value="yes">শুধুমাত্র Featured</option>
            <option value="no">নন-Featured</option>
          </select>

          {/* Trending Filter */}
          <select
            value={selectedPerformanceTrending}
            onChange={(e) => setSelectedPerformanceTrending(e.target.value)}
            style={{
              padding: '0.4rem 0.75rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-cream-border)',
              fontSize: '0.85rem',
              background: '#FFF'
            }}
          >
            <option value="all">Trending: সকল</option>
            <option value="yes">শুধুমাত্র Trending</option>
            <option value="no">নন-Trending</option>
          </select>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
            <thead>
              <tr style={{ background: 'var(--color-cream-muted)', textAlign: 'left' }}>
                <th style={{ padding: '0.75rem 0.85rem', borderRadius: 'var(--radius-md) 0 0 var(--radius-md)' }}>প্যান্ডেল</th>
                <th style={{ padding: '0.75rem 0.85rem' }}>বিভাগ</th>
                <th style={{ padding: '0.75rem 0.85rem' }}>এলাকা</th>
                <th style={{ padding: '0.75rem 0.85rem', textAlign: 'center' }}>ভোট</th>
                <th style={{ padding: '0.75rem 0.85rem', textAlign: 'center' }}>Featured</th>
                <th style={{ padding: '0.75rem 0.85rem', textAlign: 'center' }}>Trending</th>
                <th style={{ padding: '0.75rem 0.85rem' }}>যুক্ত হয়েছে</th>
                <th style={{ padding: '0.75rem 0.85rem', textAlign: 'right', borderRadius: '0 var(--radius-md) var(--radius-md) 0' }}>অ্যাকশন</th>
              </tr>
            </thead>
            <tbody>
              {filteredPerformancePandals.map((p) => (
                <tr key={p.id} style={{ borderBottom: '1px solid var(--color-cream-muted)' }}>
                  <td style={{ padding: '0.65rem 0.85rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <img
                        src={p.heroImage}
                        alt={p.name}
                        style={{ width: '36px', height: '36px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }}
                        onError={(e) => ((e.currentTarget as HTMLImageElement).src = '/pandals/sreebhumi.jpg')}
                      />
                      <div>
                        <strong style={{ color: 'var(--color-burgundy)', fontSize: '0.92rem' }}>{p.name}</strong>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>{p.theme}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '0.65rem 0.85rem' }}>
                    <span className="badge-category" style={{ fontSize: '0.76rem', padding: '0.15rem 0.55rem' }}>
                      {p.categoryName}
                    </span>
                  </td>
                  <td style={{ padding: '0.65rem 0.85rem', color: 'var(--color-text-secondary)' }}>
                    📍 {p.area}
                  </td>
                  <td style={{ padding: '0.65rem 0.85rem', textAlign: 'center', fontWeight: 800, color: 'var(--color-crimson)' }}>
                    ❤️ {toBengaliNumerals(p.voteCount)}
                  </td>
                  <td style={{ padding: '0.65rem 0.85rem', textAlign: 'center' }}>
                    {p.featured ? (
                      <span style={{ color: '#B8860B', fontWeight: 800, fontSize: '0.8rem' }}>⭐ হ্যাঁ</span>
                    ) : (
                      <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem' }}>—</span>
                    )}
                  </td>
                  <td style={{ padding: '0.65rem 0.85rem', textAlign: 'center' }}>
                    {p.trending ? (
                      <span style={{ color: '#D84315', fontWeight: 800, fontSize: '0.8rem' }}>🔥 হ্যাঁ</span>
                    ) : (
                      <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem' }}>—</span>
                    )}
                  </td>
                  <td style={{ padding: '0.65rem 0.85rem', color: 'var(--color-text-secondary)', fontSize: '0.8rem' }}>
                    {p.createdAt ? new Date(p.createdAt).toLocaleDateString('bn-BD', { dateStyle: 'short' }) : '—'}
                  </td>
                  <td style={{ padding: '0.65rem 0.85rem', textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                      <button
                        title="পাবলিক পেজ দেখুন"
                        onClick={() => onViewPublicPandal(p)}
                        style={{
                          background: 'var(--color-cream-muted)',
                          border: '1px solid var(--color-cream-border)',
                          color: 'var(--color-burgundy)',
                          padding: '0.35rem',
                          borderRadius: 'var(--radius-md)',
                          cursor: 'pointer'
                        }}
                      >
                        <ExternalLink size={15} />
                      </button>
                      <button
                        title="সম্পাদনা করুন"
                        onClick={() => onEditPandal(p)}
                        style={{
                          background: '#FFF8E1',
                          border: '1px solid #FFD54F',
                          color: '#B8860B',
                          padding: '0.35rem',
                          borderRadius: 'var(--radius-md)',
                          cursor: 'pointer'
                        }}
                      >
                        <Edit3 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

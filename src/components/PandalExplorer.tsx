import React, { useState, useMemo } from 'react';
import { Pandal, CategoryId, ZoneId } from '../types';
import { CATEGORIES_DATA, ZONES_DATA } from '../data/categoriesData';
import { PandalCard } from './PandalCard';
import { Search, MapPin, X, ArrowDownWideNarrow, Map, Sparkles } from 'lucide-react';
import { toBengaliNumerals } from '../services/geoService';

interface PandalExplorerProps {
  pandals: Pandal[];
  userVotedIds: string[];
  initialCategory?: CategoryId;
  initialSearchQuery?: string;
  onViewDetails: (pandal: Pandal) => void;
  onVote: (pandal: Pandal) => void;
  onShare: (pandal: Pandal) => void;
  onOpenMapModal: () => void;
}

export const PandalExplorer: React.FC<PandalExplorerProps> = ({
  pandals,
  userVotedIds,
  initialCategory = 'all',
  initialSearchQuery = '',
  onViewDetails,
  onVote,
  onShare,
  onOpenMapModal
}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>(initialCategory);
  const [selectedZone, setSelectedZone] = useState<ZoneId>('all');
  const [sortBy, setSortBy] = useState<'votes' | 'trending' | 'newest' | 'name'>('votes');

  // Filter and sort pandals
  const filteredPandals = useMemo(() => {
    return pandals
      .filter((pandal) => {
        // 1. Search Query filter (matches name, englishName, area, address, city, zoneName, theme, categoryName)
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch =
          !q ||
          pandal.name.toLowerCase().includes(q) ||
          pandal.englishName.toLowerCase().includes(q) ||
          pandal.area.toLowerCase().includes(q) ||
          (pandal.address && pandal.address.toLowerCase().includes(q)) ||
          (pandal.city && pandal.city.toLowerCase().includes(q)) ||
          pandal.zoneName.toLowerCase().includes(q) ||
          pandal.theme.toLowerCase().includes(q) ||
          pandal.categoryName.toLowerCase().includes(q) ||
          pandal.committee.toLowerCase().includes(q) ||
          pandal.visitingInfo.landmark.toLowerCase().includes(q);

        // 2. Category Tab filter
        let matchesCategory = true;
        if (selectedCategory === 'trending') {
          matchesCategory = !!pandal.trending;
        } else if (selectedCategory === 'best_overall') {
          // Top voted / highest rated (top 50% or > 3500 votes)
          matchesCategory = (pandal.voteCount || 0) >= 3500;
        } else if (selectedCategory !== 'all') {
          matchesCategory = pandal.category === selectedCategory;
        }

        // 3. Zone filter
        const matchesZone = selectedZone === 'all' || pandal.zone === selectedZone;

        return matchesSearch && matchesCategory && matchesZone;
      })
      .sort((a, b) => {
        if (sortBy === 'votes') {
          // সবচেয়ে বেশি ভোট
          return (b.voteCount || 0) - (a.voteCount || 0);
        } else if (sortBy === 'trending') {
          // সবচেয়ে জনপ্রিয়
          if (a.trending !== b.trending) {
            return a.trending ? -1 : 1;
          }
          return (b.voteCount || 0) - (a.voteCount || 0);
        } else if (sortBy === 'newest') {
          // নতুন প্যান্ডেল (নতুন প্রতিষ্ঠা সাল / সাম্প্রতিক)
          return (b.establishedYear || 0) - (a.establishedYear || 0);
        } else if (sortBy === 'name') {
          // নাম অনুযায়ী (বাংলা বর্ণমালা)
          return a.name.localeCompare(b.name, 'bn');
        }
        return 0;
      });
  }, [pandals, searchQuery, selectedCategory, selectedZone, sortBy]);

  return (
    <div className="section-wrapper" style={{ paddingTop: '2.5rem' }}>
      <div className="app-container">
        {/* 1. Explorer Page Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#D4AF37', fontWeight: '800', marginBottom: '0.4rem' }}>
            <Sparkles size={20} color="#D4AF37" />
            <span>পুজো পরিক্রমা ২০২৬ • সম্পূর্ণ ডিরেক্টরি</span>
          </div>
          <h1 className="font-bengali-title" style={{ fontSize: '2.6rem', color: 'var(--color-burgundy)', marginBottom: '0.5rem' }}>
            প্যান্ডেল ঘুরে দেখুন
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem', maxWidth: '680px', margin: '0 auto' }}>
            শহরের নানা প্রান্তের পুজো প্যান্ডেল এক জায়গায় আবিষ্কার করুন।
          </p>
        </div>

        {/* 2. Prominent Search Bar */}
        <div
          style={{
            maxWidth: '780px',
            margin: '0 auto 2.25rem',
            position: 'relative'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              background: '#FFF',
              border: '2px solid var(--color-gold)',
              borderRadius: 'var(--radius-full)',
              padding: '0.45rem 1.35rem',
              boxShadow: '0 6px 24px rgba(74, 14, 23, 0.12)'
            }}
          >
            <Search size={22} color="var(--color-crimson)" style={{ marginRight: '0.75rem', flexShrink: 0 }} />
            <input
              id="pandal-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="প্যান্ডেল, এলাকা বা থিম খুঁজুন..."
              style={{
                border: 'none',
                outline: 'none',
                width: '100%',
                fontFamily: 'var(--font-bengali-ui)',
                fontSize: '1.1rem',
                color: 'var(--color-text-primary)',
                background: 'transparent'
              }}
            />
            {searchQuery && (
              <button
                id="btn-clear-search"
                onClick={() => setSearchQuery('')}
                title="অনুসন্ধান মুছে ফেলুন"
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-text-secondary)',
                  cursor: 'pointer',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* 3. Category Tabs (Horizontally scrollable & swipeable on mobile) */}
        <div
          className="hide-scrollbar"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            overflowX: 'auto',
            paddingBottom: '0.65rem',
            marginBottom: '1.5rem',
            WebkitOverflowScrolling: 'touch',
            touchAction: 'pan-x'
          }}
        >
          {CATEGORIES_DATA.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`tab-cat-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  whiteSpace: 'nowrap',
                  padding: '0.5rem 1.1rem',
                  borderRadius: 'var(--radius-full)',
                  border: isSelected ? '1.5px solid var(--color-gold)' : '1px solid var(--color-cream-border)',
                  background: isSelected ? 'linear-gradient(135deg, #4A0E17, #721422)' : '#FFF',
                  color: isSelected ? '#FFF' : 'var(--color-text-primary)',
                  fontFamily: 'var(--font-bengali-ui)',
                  fontSize: '0.92rem',
                  fontWeight: isSelected ? '700' : '600',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  boxShadow: isSelected ? '0 4px 14px rgba(74, 14, 23, 0.25)' : 'none',
                  transition: 'all 0.2s ease',
                  flexShrink: 0
                }}
              >
                <span>{cat.icon}</span>
                <span>{cat.shortName || cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* 4. Controls Bar: Zone Filters & Sorting Dropdown */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            background: '#FFF',
            border: '1px solid var(--color-cream-border)',
            borderRadius: 'var(--radius-lg)',
            padding: '0.9rem 1.25rem',
            marginBottom: '2rem',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          {/* Zone Selection Pills */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--color-crimson)', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <MapPin size={16} /> এলাকা:
            </span>
            {ZONES_DATA.map((z) => {
              const isZoneSelected = selectedZone === z.id;
              return (
                <button
                  key={z.id}
                  id={`btn-zone-${z.id}`}
                  onClick={() => setSelectedZone(z.id as ZoneId)}
                  style={{
                    background: isZoneSelected ? 'var(--color-burgundy)' : 'var(--color-cream-muted)',
                    color: isZoneSelected ? '#FFF' : 'var(--color-text-primary)',
                    border: isZoneSelected ? '1px solid var(--color-gold)' : '1px solid transparent',
                    padding: '0.35rem 0.75rem',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.85rem',
                    fontWeight: isZoneSelected ? '700' : '600',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {z.name}
                </button>
              );
            })}
          </div>

          {/* Sorting Dropdown & Map View Button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            {/* Sorting Dropdown */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ArrowDownWideNarrow size={16} color="var(--color-crimson)" />
              <label htmlFor="sort-by-select" style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-burgundy)' }}>
                সাজান:
              </label>
              <select
                id="sort-by-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                style={{
                  background: 'var(--color-cream-muted)',
                  border: '1.5px solid var(--color-gold)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.4rem 0.85rem',
                  fontFamily: 'var(--font-bengali-ui)',
                  fontSize: '0.9rem',
                  fontWeight: '700',
                  color: 'var(--color-burgundy)',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="votes">সবচেয়ে বেশি ভোট</option>
                <option value="trending">সবচেয়ে জনপ্রিয়</option>
                <option value="newest">নতুন প্যান্ডেল</option>
                <option value="name">নাম অনুযায়ী</option>
              </select>
            </div>

            {/* Map View Trigger */}
            <button
              id="btn-switch-map-view"
              className="btn-card-details"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.4rem 0.9rem',
                fontSize: '0.88rem'
              }}
              onClick={onOpenMapModal}
            >
              <Map size={16} />
              <span>ম্যাপ ভিউ 🗺️</span>
            </button>
          </div>
        </div>

        {/* 5. Results Counter */}
        <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
          <span style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', fontWeight: '600' }}>
            মোট <strong style={{ color: 'var(--color-burgundy)', fontSize: '1.15rem' }}>{toBengaliNumerals(filteredPandals.length)}</strong> টি প্যান্ডেল পাওয়া গেছে
          </span>
          {searchQuery && (
            <span style={{ fontSize: '0.9rem', color: 'var(--color-crimson)', fontWeight: '600' }}>
              “{searchQuery}” এর ফলাফল
            </span>
          )}
        </div>

        {/* 6. Pandal Grid / Empty State */}
        {filteredPandals.length > 0 ? (
          <div className="pandal-grid">
            {filteredPandals.map((pandal) => (
              <PandalCard
                key={pandal.id}
                pandal={pandal}
                hasVoted={userVotedIds.includes(pandal.id)}
                onViewDetails={onViewDetails}
                onVote={onVote}
                onShare={onShare}
              />
            ))}
          </div>
        ) : (
          /* Empty State when no results found */
          <div
            style={{
              textAlign: 'center',
              padding: '4.5rem 1.5rem',
              background: '#FFF',
              borderRadius: 'var(--radius-xl)',
              border: '2px dashed var(--color-cream-border)',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🪔</div>
            <h3
              className="font-bengali-title"
              style={{ fontSize: '1.75rem', color: 'var(--color-burgundy)', marginBottom: '0.5rem' }}
            >
              {selectedCategory !== 'all' && !searchQuery
                ? 'এই বিভাগে প্যান্ডেল শীঘ্রই যোগ করা হবে।'
                : 'এই নামে কোনো প্যান্ডেল পাওয়া যায়নি।'}
            </h3>
            <p style={{ color: 'var(--color-text-secondary)', maxWidth: '520px', margin: '0 auto 1.75rem', fontSize: '1.05rem', lineHeight: '1.6' }}>
              {selectedCategory !== 'all' && !searchQuery
                ? 'শারদীয়া ২০২৬ উপলক্ষে এই বিভাগে নতুন পুজো প্যান্ডেলের তথ্য শীঘ্রই যুক্ত করা হচ্ছে।'
                : 'আপনার দেওয়া কিওয়ার্ডের সাথে মিলছে এমন কোনো পুজো প্যান্ডেল নেই। অনুগ্রহ করে বানান পরীক্ষা করুন অথবা ফিল্টার পরিবর্তন করে দেখুন।'}
            </p>
            <button
              id="btn-reset-filters"
              className="btn-hero-primary"
              style={{ display: 'inline-flex', padding: '0.75rem 1.75rem', fontSize: '1rem' }}
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedZone('all');
                setSortBy('votes');
              }}
            >
              🔄 সব ফিল্টার রিসেট করুন
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

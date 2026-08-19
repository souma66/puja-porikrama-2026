import React, { useState, useEffect, useMemo } from 'react';
import { Pandal, AdminTab } from '../../types';
import { databaseService } from '../../services/databaseService';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  ExternalLink,
  Sparkles,
  Flame,
  CheckCircle2,
  XCircle,
  X,
  AlertTriangle
} from 'lucide-react';
import { toBengaliNumerals } from '../../services/geoService';

interface AdminPandalsListProps {
  currentAdminId: string;
  onSelectAdminTab: (tab: AdminTab) => void;
  onEditPandal: (pandal: Pandal) => void;
  onViewPublicPandal: (pandal: Pandal) => void;
  onShowToast: (msg: string, type: 'success' | 'warning' | 'info') => void;
}

export const AdminPandalsList: React.FC<AdminPandalsListProps> = ({
  currentAdminId,
  onSelectAdminTab,
  onEditPandal,
  onViewPublicPandal,
  onShowToast
}) => {
  const [pandals, setPandals] = useState<Pandal[]>([]);
  const [search, setSearch] = useState('');
  const [selectedZone, setSelectedZone] = useState('all');
  const [deleteTargetPandal, setDeleteTargetPandal] = useState<Pandal | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadPandals = async () => {
    const list = await databaseService.getPandals();
    setPandals(list);
  };

  useEffect(() => {
    loadPandals();
  }, []);

  // Filtered pandals
  const filteredPandals = useMemo(() => {
    return pandals.filter((p) => {
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.area.toLowerCase().includes(search.toLowerCase()) ||
        p.theme.toLowerCase().includes(search.toLowerCase());
      const matchZone = selectedZone === 'all' || p.zone === selectedZone;
      return matchSearch && matchZone;
    });
  }, [pandals, search, selectedZone]);

  const [togglingId, setTogglingId] = useState<string | null>(null);

  // Quick Toggle Status (Featured / Trending) with Instant Optimistic Update & Loading State
  const handleToggleStatus = async (pandal: Pandal, field: 'featured' | 'trending') => {
    const updatedValue = !pandal[field];
    const toggleKey = `${pandal.id}-${field}`;
    setTogglingId(toggleKey);

    // Optimistic local update
    setPandals((prev) =>
      prev.map((item) => (item.id === pandal.id ? { ...item, [field]: updatedValue } : item))
    );

    try {
      const res = await databaseService.updatePandal(
        pandal.id,
        { [field]: updatedValue },
        currentAdminId
      );

      if (res.success) {
        onShowToast(
          `“${pandal.name}” ${field === 'featured' ? (updatedValue ? '✨ ফিচার্ড তালিকায় যুক্ত হয়েছে' : 'ফিচার্ড তালিকা থেকে সরানো হয়েছে') : (updatedValue ? '🔥 ট্রেন্ডিং তালিকায় যুক্ত হয়েছে' : 'ট্রেন্ডিং তালিকা থেকে সরানো হয়েছে')}।`,
          'success'
        );
      } else {
        // Revert on error
        setPandals((prev) =>
          prev.map((item) => (item.id === pandal.id ? { ...item, [field]: !updatedValue } : item))
        );
        onShowToast(res.message, 'warning');
      }
    } catch {
      // Revert on error
      setPandals((prev) =>
        prev.map((item) => (item.id === pandal.id ? { ...item, [field]: !updatedValue } : item))
      );
      onShowToast('স্ট্যাটাস পরিবর্তন করতে ব্যর্থ হয়েছে।', 'warning');
    } finally {
      setTogglingId(null);
    }
  };

  // Confirm Delete
  const handleConfirmDelete = async () => {
    if (!deleteTargetPandal) return;
    setIsDeleting(true);
    try {
      const res = await databaseService.deletePandal(deleteTargetPandal.id, currentAdminId);
      if (res.success) {
        onShowToast(res.message, 'success');
        setDeleteTargetPandal(null);
        loadPandals();
      } else {
        onShowToast(res.message, 'warning');
      }
    } catch {
      onShowToast('প্যান্ডেল মুছে ফেলতে সমস্যা হয়েছে।', 'warning');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Header & New Pandal CTA */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        <div>
          <h1 className="font-bengali-title" style={{ fontSize: '1.9rem', color: 'var(--color-burgundy)' }}>
            🪔 প্যান্ডেল তালিকা ও পরিচালনা
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
            ডাটাবেজে সংরক্ষিত সকল প্যান্ডেল সম্পাদনা, স্থিতি পরিবর্তন ও নতুন মণ্ডপ সংযোজন
          </p>
        </div>

        <button
          id="btn-admin-create-pandal"
          className="btn-hero-primary"
          style={{ display: 'inline-flex', padding: '0.75rem 1.35rem', fontSize: '0.95rem' }}
          onClick={() => onSelectAdminTab('new-pandal')}
        >
          <Plus size={18} />
          <span>+ নতুন প্যান্ডেল যোগ করুন</span>
        </button>
      </div>

      {/* Search and Filters Bar */}
      <div
        style={{
          background: '#FFF',
          border: '1.5px solid var(--color-cream-border)',
          borderRadius: 'var(--radius-xl)',
          padding: '1.25rem',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: 'var(--shadow-sm)'
        }}
      >
        <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
          <Search size={18} color="var(--color-crimson)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            id="admin-search-pandals"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="প্যান্ডেলের নাম, এলাকা বা থিম খুঁজুন..."
            style={{
              width: '100%',
              padding: '0.65rem 1rem 0.65rem 2.6rem',
              borderRadius: 'var(--radius-full)',
              border: '1.5px solid var(--color-cream-border)',
              fontFamily: 'var(--font-bengali-ui)',
              fontSize: '0.95rem',
              outline: 'none'
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {['all', 'north', 'south', 'central', 'saltlake', 'howrah'].map((zoneKey) => (
            <button
              key={zoneKey}
              onClick={() => setSelectedZone(zoneKey)}
              style={{
                background: selectedZone === zoneKey ? 'var(--color-burgundy)' : 'var(--color-cream-muted)',
                color: selectedZone === zoneKey ? '#FFF' : 'var(--color-text-primary)',
                border: 'none',
                borderRadius: 'var(--radius-full)',
                padding: '0.45rem 0.95rem',
                fontSize: '0.85rem',
                fontWeight: selectedZone === zoneKey ? 700 : 500,
                cursor: 'pointer'
              }}
            >
              {zoneKey === 'all'
                ? 'সকল এলাকা'
                : zoneKey === 'north'
                ? 'উত্তর কলকাতা'
                : zoneKey === 'south'
                ? 'দক্ষিণ কলকাতা'
                : zoneKey === 'central'
                ? 'মধ্য কলকাতা'
                : zoneKey === 'saltlake'
                ? 'সল্টলেক'
                : 'হাওড়া'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Table */}
      <div
        style={{
          background: '#FFF',
          border: '1.5px solid var(--color-cream-border)',
          borderRadius: 'var(--radius-xl)',
          padding: '1.5rem',
          boxShadow: 'var(--shadow-sm)',
          overflowX: 'auto'
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.92rem' }}>
          <thead>
            <tr style={{ background: 'var(--color-cream-muted)', textAlign: 'left', borderBottom: '2px solid var(--color-gold)' }}>
              <th style={{ padding: '0.85rem', borderRadius: 'var(--radius-md) 0 0 var(--radius-md)' }}>ছবি</th>
              <th style={{ padding: '0.85rem' }}>প্যান্ডেলের নাম</th>
              <th style={{ padding: '0.85rem' }}>এলাকা</th>
              <th style={{ padding: '0.85rem' }}>বিভাগ</th>
              <th style={{ padding: '0.85rem', textAlign: 'center' }}>ভোট</th>
              <th style={{ padding: '0.85rem', textAlign: 'center' }}>Featured</th>
              <th style={{ padding: '0.85rem', textAlign: 'center' }}>Trending</th>
              <th style={{ padding: '0.85rem', textAlign: 'right', borderRadius: '0 var(--radius-md) var(--radius-md) 0' }}>অ্যাকশন</th>
            </tr>
          </thead>
          <tbody>
            {filteredPandals.map((p) => (
              <tr key={p.id} style={{ borderBottom: '1px solid var(--color-cream-muted)' }}>
                {/* Photo */}
                <td style={{ padding: '0.75rem 0.85rem' }}>
                  <img
                    src={p.heroImage}
                    alt={p.name}
                    style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/pandals/sreebhumi.jpg';
                    }}
                  />
                </td>

                {/* Name & Theme */}
                <td style={{ padding: '0.75rem 0.85rem' }}>
                  <strong style={{ color: 'var(--color-burgundy)', fontSize: '1rem', display: 'block' }}>
                    {p.name}
                  </strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                    ✨ {p.theme}
                  </span>
                </td>

                {/* Area */}
                <td style={{ padding: '0.75rem 0.85rem', color: 'var(--color-text-primary)' }}>
                  {p.area}
                </td>

                {/* Category */}
                <td style={{ padding: '0.75rem 0.85rem' }}>
                  <span className="badge-category" style={{ fontSize: '0.8rem', padding: '0.2rem 0.6rem' }}>
                    {p.categoryName}
                  </span>
                </td>

                {/* Vote Count */}
                <td style={{ padding: '0.75rem 0.85rem', textAlign: 'center', fontWeight: 800, color: 'var(--color-crimson)' }}>
                  ❤️ {toBengaliNumerals(p.voteCount)}
                </td>

                {/* Featured Switch */}
                <td style={{ padding: '0.75rem 0.85rem', textAlign: 'center' }}>
                  <button
                    id={`toggle-featured-${p.id}`}
                    disabled={togglingId === `${p.id}-featured`}
                    onClick={() => handleToggleStatus(p, 'featured')}
                    style={{
                      background: p.featured ? '#FFF8E1' : 'var(--color-cream-muted)',
                      border: p.featured ? '1.5px solid #FFD54F' : '1px solid var(--color-cream-border)',
                      color: p.featured ? '#B8860B' : 'var(--color-text-secondary)',
                      padding: '0.35rem 0.75rem',
                      borderRadius: 'var(--radius-full)',
                      cursor: togglingId === `${p.id}-featured` ? 'wait' : 'pointer',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      boxShadow: p.featured ? '0 2px 6px rgba(212,175,55,0.25)' : 'none',
                      transition: 'all 0.2s'
                    }}
                  >
                    <Sparkles size={13} fill={p.featured ? '#B8860B' : 'none'} />
                    <span>
                      {togglingId === `${p.id}-featured` ? '...' : p.featured ? 'ফিচার্ড' : 'সাধারণ'}
                    </span>
                  </button>
                </td>

                {/* Trending Switch */}
                <td style={{ padding: '0.75rem 0.85rem', textAlign: 'center' }}>
                  <button
                    id={`toggle-trending-${p.id}`}
                    disabled={togglingId === `${p.id}-trending`}
                    onClick={() => handleToggleStatus(p, 'trending')}
                    style={{
                      background: p.trending ? '#FBE9E7' : 'var(--color-cream-muted)',
                      border: p.trending ? '1.5px solid #FFAB91' : '1px solid var(--color-cream-border)',
                      color: p.trending ? '#D84315' : 'var(--color-text-secondary)',
                      padding: '0.35rem 0.75rem',
                      borderRadius: 'var(--radius-full)',
                      cursor: togglingId === `${p.id}-trending` ? 'wait' : 'pointer',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      boxShadow: p.trending ? '0 2px 6px rgba(216,67,21,0.25)' : 'none',
                      transition: 'all 0.2s'
                    }}
                  >
                    <Flame size={13} fill={p.trending ? '#D84315' : 'none'} />
                    <span>
                      {togglingId === `${p.id}-trending` ? '...' : p.trending ? 'ট্রেন্ডিং' : 'স্বাভাবিক'}
                    </span>
                  </button>
                </td>

                {/* Actions: Edit, Delete, View Public */}
                <td style={{ padding: '0.75rem 0.85rem', textAlign: 'right' }}>
                  <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                    {/* View Public Details */}
                    <button
                      title="পাবলিক পেজ দেখুন"
                      onClick={() => onViewPublicPandal(p)}
                      style={{
                        background: 'var(--color-cream-muted)',
                        border: '1px solid var(--color-cream-border)',
                        color: 'var(--color-burgundy)',
                        padding: '0.4rem',
                        borderRadius: 'var(--radius-md)',
                        cursor: 'pointer'
                      }}
                    >
                      <ExternalLink size={15} />
                    </button>

                    {/* Edit */}
                    <button
                      id={`btn-edit-pandal-${p.id}`}
                      title="সম্পাদনা করুন"
                      onClick={() => onEditPandal(p)}
                      style={{
                        background: '#E8F5E9',
                        border: '1px solid #C8E6C9',
                        color: '#2E7D32',
                        padding: '0.4rem',
                        borderRadius: 'var(--radius-md)',
                        cursor: 'pointer'
                      }}
                    >
                      <Edit2 size={15} />
                    </button>

                    {/* Delete */}
                    <button
                      id={`btn-delete-pandal-${p.id}`}
                      title="মুছে ফেলুন"
                      onClick={() => setDeleteTargetPandal(p)}
                      style={{
                        background: '#FFEBEE',
                        border: '1px solid #FFCDD2',
                        color: '#C62828',
                        padding: '0.4rem',
                        borderRadius: 'var(--radius-md)',
                        cursor: 'pointer'
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Delete Confirmation Modal Dialog */}
      {deleteTargetPandal && (
        <div className="modal-backdrop" onClick={() => setDeleteTargetPandal(null)}>
          <div
            className="modal-content-card"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '480px', padding: '2rem', textAlign: 'center' }}
          >
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: '#FFEBEE',
                color: '#C62828',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem'
              }}
            >
              <AlertTriangle size={34} />
            </div>

            <h3 className="font-bengali-title" style={{ fontSize: '1.5rem', color: '#C62828', marginBottom: '0.5rem' }}>
              আপনি কি নিশ্চিতভাবে এই প্যান্ডেলটি মুছে ফেলতে চান?
            </h3>

            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: '1.5' }}>
              <strong>“{deleteTargetPandal.name}”</strong> মুছে ফেললে এর সাথে সম্পর্কিত সকল ভোট ও তথ্য ডাটাবেজ থেকে স্থায়ীভাবে মুছে যাবে।
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <button
                id="btn-cancel-delete"
                onClick={() => setDeleteTargetPandal(null)}
                style={{
                  background: 'var(--color-cream-muted)',
                  border: '1.5px solid var(--color-cream-border)',
                  color: 'var(--color-text-primary)',
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  cursor: 'pointer'
                }}
              >
                বাতিল
              </button>

              <button
                id="btn-confirm-delete"
                disabled={isDeleting}
                onClick={handleConfirmDelete}
                style={{
                  background: '#C62828',
                  border: 'none',
                  color: '#FFF',
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  cursor: 'pointer'
                }}
              >
                {isDeleting ? 'মুছে ফেলা হচ্ছে...' : 'মুছে ফেলুন'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState, useEffect, useMemo } from 'react';
import { VoteRecord } from '../../types';
import { databaseService } from '../../services/databaseService';
import { Heart, Search, Calendar, User, ShieldCheck } from 'lucide-react';
import { toBengaliNumerals } from '../../services/geoService';

export const AdminVotesList: React.FC = () => {
  const [votes, setVotes] = useState<VoteRecord[]>([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      const list = await databaseService.getAllVotesDetailed();
      setVotes(list);
      setIsLoading(false);
    };
    load();
  }, []);

  const filtered = useMemo(() => {
    return votes.filter(
      (v) =>
        (v.userName || '').toLowerCase().includes(search.toLowerCase()) ||
        (v.userEmail || '').toLowerCase().includes(search.toLowerCase()) ||
        (v.pandalName || '').toLowerCase().includes(search.toLowerCase())
    );
  }, [votes, search]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        <div>
          <h1 className="font-bengali-title" style={{ fontSize: '1.9rem', color: 'var(--color-burgundy)' }}>
            🏆 লাইভ ভোটিং রেকর্ড ও অডিট লগ
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
            ডাটাবেজে সংরক্ষিত প্রতিটি অনুমোদিত ও একক ভোটের সরাসরি বিবরণী (মোট: {toBengaliNumerals(votes.length)} টি ভোট)
          </p>
        </div>

        <div
          style={{
            background: 'rgba(74, 14, 23, 0.08)',
            border: '1.5px solid var(--color-gold)',
            padding: '0.5rem 1rem',
            borderRadius: 'var(--radius-full)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            fontSize: '0.85rem',
            fontWeight: 700,
            color: 'var(--color-burgundy)'
          }}
        >
          <ShieldCheck size={16} color="var(--color-crimson)" />
          <span>একক-ভোট সুরক্ষিত ডাটাবেজ</span>
        </div>
      </div>

      {/* Search Input */}
      <div
        style={{
          background: '#FFF',
          border: '1.5px solid var(--color-cream-border)',
          borderRadius: 'var(--radius-xl)',
          padding: '1rem 1.25rem',
          boxShadow: 'var(--shadow-sm)',
          position: 'relative'
        }}
      >
        <Search size={18} color="var(--color-crimson)" style={{ position: 'absolute', left: '1.5rem', top: '50%', transform: 'translateY(-50%)' }} />
        <input
          id="admin-search-votes"
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ভোটারের নাম, ইমেইল বা প্যান্ডেলের নাম লিখে অনুসন্ধান করুন..."
          style={{
            width: '100%',
            padding: '0.65rem 1rem 0.65rem 2.75rem',
            borderRadius: 'var(--radius-full)',
            border: '1.5px solid var(--color-cream-border)',
            fontFamily: 'var(--font-bengali-ui)',
            fontSize: '0.95rem',
            outline: 'none'
          }}
        />
      </div>

      {/* Votes Table */}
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
        {isLoading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-secondary)' }}>
            ভোটিং ডাটা লোড হচ্ছে...
          </div>
        ) : filtered.length > 0 ? (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.92rem' }}>
            <thead>
              <tr style={{ background: 'var(--color-cream-muted)', textAlign: 'left', borderBottom: '2px solid var(--color-gold)' }}>
                <th style={{ padding: '0.85rem', borderRadius: 'var(--radius-md) 0 0 var(--radius-md)' }}>ভোটার (User)</th>
                <th style={{ padding: '0.85rem' }}>ভোটারের ইমেইল</th>
                <th style={{ padding: '0.85rem' }}>প্যান্ডেল (Pandal)</th>
                <th style={{ padding: '0.85rem' }}>তারিখ</th>
                <th style={{ padding: '0.85rem', borderRadius: '0 var(--radius-md) var(--radius-md) 0' }}>সময়</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => {
                const dateObj = new Date(v.createdAt);
                return (
                  <tr key={v.id} style={{ borderBottom: '1px solid var(--color-cream-muted)' }}>
                    <td style={{ padding: '0.85rem', fontWeight: 700, color: 'var(--color-burgundy)' }}>
                      👤 {v.userName}
                    </td>
                    <td style={{ padding: '0.85rem', color: 'var(--color-text-secondary)' }}>
                      {v.userEmail}
                    </td>
                    <td style={{ padding: '0.85rem', fontWeight: 800, color: 'var(--color-crimson)' }}>
                      🌺 {v.pandalName}
                    </td>
                    <td style={{ padding: '0.85rem', color: 'var(--color-text-primary)' }}>
                      {dateObj.toLocaleDateString('bn-BD', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </td>
                    <td style={{ padding: '0.85rem', color: 'var(--color-text-secondary)' }}>
                      {dateObj.toLocaleTimeString('bn-BD', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-secondary)' }}>
            কোনো ভোটিং রেকর্ড পাওয়া যায়নি।
          </div>
        )}
      </div>
    </div>
  );
};

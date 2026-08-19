import React, { useState, useEffect } from 'react';
import { User } from '../../types';
import { databaseService } from '../../services/databaseService';
import { Users, Search, ShieldCheck, Heart, Mail } from 'lucide-react';
import { toBengaliNumerals } from '../../services/geoService';

export const AdminUsersList: React.FC = () => {
  const [userRecords, setUserRecords] = useState<{ user: User; voteCount: number }[]>([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      const list = await databaseService.getAllUsersDetailed();
      setUserRecords(list);
      setIsLoading(false);
    };
    load();
  }, []);

  const filtered = userRecords.filter(
    ({ user }) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Top Header */}
      <div>
        <h1 className="font-bengali-title" style={{ fontSize: '1.9rem', color: 'var(--color-burgundy)' }}>
          👥 নিবন্ধিত ভোটার ও ব্যবহারকারী তালিকা
        </h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
          মোট নিবন্ধিত ব্যবহারকারী: {toBengaliNumerals(userRecords.length)} জন
        </p>
      </div>

      {/* Search Bar */}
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
          id="admin-search-users"
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ব্যবহারকারীর নাম বা ইমেইল দিয়ে অনুসন্ধান করুন..."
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

      {/* Users Table */}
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
            ব্যবহারকারী তালিকা লোড হচ্ছে...
          </div>
        ) : filtered.length > 0 ? (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.92rem' }}>
            <thead>
              <tr style={{ background: 'var(--color-cream-muted)', textAlign: 'left', borderBottom: '2px solid var(--color-gold)' }}>
                <th style={{ padding: '0.85rem', borderRadius: 'var(--radius-md) 0 0 var(--radius-md)' }}>অ্যাভাটার ও নাম</th>
                <th style={{ padding: '0.85rem' }}>ইমেইল ঠিকানা</th>
                <th style={{ padding: '0.85rem' }}>ভূমিকা (Role)</th>
                <th style={{ padding: '0.85rem' }}>যোগদানের তারিখ</th>
                <th style={{ padding: '0.85rem', textAlign: 'center', borderRadius: '0 var(--radius-md) var(--radius-md) 0' }}>প্রদত্ত ভোট সংখ্যা</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(({ user, voteCount }) => (
                <tr key={user.id} style={{ borderBottom: '1px solid var(--color-cream-muted)' }}>
                  {/* Name & Avatar */}
                  <td style={{ padding: '0.85rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <img
                        src={user.avatar}
                        alt={user.name}
                        style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', border: '1.5px solid var(--color-gold)' }}
                      />
                      <div>
                        <strong style={{ color: 'var(--color-burgundy)', fontSize: '0.95rem' }}>
                          {user.name}
                        </strong>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                          ID: {user.id}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Email */}
                  <td style={{ padding: '0.85rem', color: 'var(--color-text-primary)' }}>
                    {user.email}
                  </td>

                  {/* Role */}
                  <td style={{ padding: '0.85rem' }}>
                    <span
                      style={{
                        background: user.role === 'admin' ? '#FFEBEE' : '#E8F5E9',
                        color: user.role === 'admin' ? '#C62828' : '#2E7D32',
                        border: `1px solid ${user.role === 'admin' ? '#FFCDD2' : '#C8E6C9'}`,
                        padding: '0.2rem 0.65rem',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '3px'
                      }}
                    >
                      {user.role === 'admin' ? '🛡️ প্রশাসক (Admin)' : '👤 সাধারণ ভোটার (User)'}
                    </span>
                  </td>

                  {/* Joined Date */}
                  <td style={{ padding: '0.85rem', color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
                    {user.createdAt
                      ? new Date(user.createdAt).toLocaleDateString('bn-BD', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })
                      : '২০২৬'}
                  </td>

                  {/* Votes Cast */}
                  <td style={{ padding: '0.85rem', textAlign: 'center', fontWeight: 800, color: 'var(--color-crimson)' }}>
                    ❤️ {toBengaliNumerals(voteCount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-secondary)' }}>
            কোনো ব্যবহারকারী পাওয়া যায়নি।
          </div>
        )}
      </div>
    </div>
  );
};

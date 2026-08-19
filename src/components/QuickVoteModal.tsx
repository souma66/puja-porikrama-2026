import React, { useState } from 'react';
import { Pandal } from '../types';
import { X, Search, Heart } from 'lucide-react';
import { toBengaliNumerals } from '../services/geoService';

interface QuickVoteModalProps {
  pandals: Pandal[];
  userVotedIds: string[];
  onVote: (pandal: Pandal) => void;
  onClose: () => void;
}

export const QuickVoteModal: React.FC<QuickVoteModalProps> = ({
  pandals,
  userVotedIds,
  onVote,
  onClose
}) => {
  const [search, setSearch] = useState('');

  const filtered = pandals.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.area.toLowerCase().includes(search.toLowerCase()) ||
      p.theme.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content-card"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '620px', padding: '2rem' }}
      >
        <button className="modal-close-btn" onClick={onClose}>
          <X size={18} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>❤️</div>
          <h2 className="font-bengali-title" style={{ fontSize: '1.8rem', color: 'var(--color-burgundy)', marginBottom: '0.25rem' }}>
            আপনার পছন্দের পুজোকে ভোট দিন
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
            নিচের তালিকা থেকে যেকোনো প্যান্ডেল নির্বাচন করে ভোট দিন
          </p>
        </div>

        {/* Search input */}
        <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
          <Search size={18} color="var(--color-crimson)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="প্যান্ডেলের নাম লিখুন..."
            style={{
              width: '100%',
              padding: '0.75rem 1rem 0.75rem 2.75rem',
              borderRadius: 'var(--radius-full)',
              border: '1.5px solid var(--color-gold)',
              fontSize: '1rem',
              fontFamily: 'var(--font-bengali-ui)',
              outline: 'none'
            }}
          />
        </div>

        {/* Pandal list */}
        <div style={{ maxHeight: '380px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingRight: '0.25rem' }}>
          {filtered.map((pandal) => {
            const hasVoted = userVotedIds.includes(pandal.id);
            return (
              <div
                key={pandal.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: '#FFF',
                  border: '1px solid var(--color-cream-border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '0.75rem 1rem',
                  gap: '0.75rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <img
                    src={pandal.heroImage}
                    alt={pandal.name}
                    style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/pandals/sreebhumi.jpg';
                    }}
                  />
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-bengali-title)', fontSize: '1.05rem', color: 'var(--color-burgundy)', lineHeight: '1.2' }}>
                      {pandal.name}
                    </h4>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                      {pandal.area} • {toBengaliNumerals(pandal.voteCount)} টি ভোট
                    </span>
                  </div>
                </div>

                <button
                  id={`quick-vote-btn-${pandal.id}`}
                  className={`btn-card-vote ${hasVoted ? 'btn-card-voted' : ''}`}
                  style={{ padding: '0.45rem 0.85rem', fontSize: '0.85rem', flexShrink: 0 }}
                  onClick={() => onVote(pandal)}
                >
                  <Heart size={14} fill={hasVoted ? '#2E7D32' : '#FFF'} />
                  <span>{hasVoted ? 'ভোট দেওয়া হয়েছে' : 'ভোট দিন'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

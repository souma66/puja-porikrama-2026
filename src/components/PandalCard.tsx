import React, { useState } from 'react';
import { Pandal } from '../types';
import { MapPin, Heart, Share2, Flame, Sparkles } from 'lucide-react';
import { toBengaliNumerals, formatDistanceBengali } from '../services/geoService';

interface PandalCardProps {
  pandal: Pandal;
  hasVoted: boolean;
  onViewDetails: (pandal: Pandal) => void;
  onVote: (pandal: Pandal) => void;
  onShare: (pandal: Pandal) => void;
}

export const PandalCard: React.FC<PandalCardProps> = ({
  pandal,
  hasVoted,
  onViewDetails,
  onVote,
  onShare
}) => {
  const [imgSrc, setImgSrc] = useState(pandal.heroImage);

  const getCrowdClass = (level: string) => {
    switch (level) {
      case 'স্বাভাবিক':
        return 'crowd-low';
      case 'মাঝারি ভিড়':
        return 'crowd-medium';
      case 'প্রচণ্ড ভিড়':
        return 'crowd-high';
      case 'তুঙ্গে ভিড়':
        return 'crowd-peak';
      default:
        return 'crowd-medium';
    }
  };

  return (
    <div className="pandal-card" id={`pandal-card-${pandal.id}`}>
      {/* Top Image Box */}
      <div className="card-image-wrap" onClick={() => onViewDetails(pandal)} style={{ cursor: 'pointer' }}>
        <img
          src={imgSrc}
          alt={pandal.name}
          className="card-img"
          loading="lazy"
          onError={() => setImgSrc('/pandals/sreebhumi.jpg')}
        />
        <div className="card-gradient-overlay" />

        {/* Top Badges (Category + Trending OR Featured) */}
        <div className="card-top-badges">
          <span className="badge-category">{pandal.categoryName}</span>
          {pandal.trending ? (
            <span className="badge-trending">
              <Flame size={12} fill="#FFF" />
              <span>🔥 Trending</span>
            </span>
          ) : pandal.featured ? (
            <span
              style={{
                background: 'linear-gradient(135deg, #B8860B 0%, #D4AF37 100%)',
                color: '#FFF',
                fontSize: '0.75rem',
                fontWeight: 800,
                padding: '0.25rem 0.65rem',
                borderRadius: 'var(--radius-full)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                border: '1px solid rgba(255,255,255,0.4)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.35)'
              }}
            >
              <Sparkles size={12} fill="#FFF" />
              <span>✨ Featured</span>
            </span>
          ) : null}
        </div>

        {/* Bottom Image Overlay Tag: Area and Distance */}
        <div className="card-bottom-info">
          <div className="card-location-tag">
            <MapPin size={14} color="#FFD54F" />
            <span>{pandal.area} • {pandal.zoneName}</span>
            {pandal.distanceKm !== undefined && (
              <span style={{ marginLeft: 'auto', background: 'rgba(0,0,0,0.6)', padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem', color: '#FFF' }}>
                {formatDistanceBengali(pandal.distanceKm)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="card-body">
        <h3 className="card-title" onClick={() => onViewDetails(pandal)} style={{ cursor: 'pointer' }}>
          {pandal.name}
        </h3>
        <span className="card-theme-tag">✨ থিম: {pandal.theme}</span>

        <p className="card-description">{pandal.description}</p>

        {/* Live Metrics Row */}
        <div className="card-stats-row">
          <div className={`crowd-status-pill ${getCrowdClass(pandal.visitingInfo.crowdLevel)}`}>
            <span>●</span> {pandal.visitingInfo.crowdLevel}
          </div>

          <div className="vote-counter-badge">
            <Heart size={16} fill={hasVoted ? '#A81C28' : 'none'} color="#A81C28" />
            <span>
              {pandal.voteCount && pandal.voteCount > 0
                ? `${toBengaliNumerals(pandal.voteCount)} টি ভোট`
                : 'এখনও কোনো ভোট পড়েনি'}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="card-actions">
          <button
            id={`btn-view-${pandal.id}`}
            className="btn-card-details"
            onClick={() => onViewDetails(pandal)}
          >
            বিস্তারিত দেখুন
          </button>

          <button
            id={`btn-vote-${pandal.id}`}
            className={`btn-card-vote ${hasVoted ? 'btn-card-voted' : ''}`}
            onClick={() => onVote(pandal)}
          >
            <Heart size={15} fill={hasVoted ? '#2E7D32' : '#FFF'} />
            <span>{hasVoted ? '❤️ ভোট দেওয়া হয়েছে' : '❤️ ভোট দিন'}</span>
          </button>

          <button
            id={`btn-share-${pandal.id}`}
            className="btn-card-share"
            onClick={() => onShare(pandal)}
            title="বন্ধুদের সঙ্গে শেয়ার করুন"
            aria-label={`Share ${pandal.name}`}
          >
            <Share2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Pandal } from '../types';
import {
  X,
  MapPin,
  Heart,
  Share2,
  Navigation,
  Train,
  Clock,
  Award,
  Sparkles,
  Calendar,
  Building,
  CheckCircle2
} from 'lucide-react';
import { toBengaliNumerals } from '../services/geoService';

interface PandalDetailsModalProps {
  pandal: Pandal | null;
  hasVoted: boolean;
  onClose: () => void;
  onVote: (pandal: Pandal) => void;
  onShare: (pandal: Pandal) => void;
}

export const PandalDetailsModal: React.FC<PandalDetailsModalProps> = ({
  pandal,
  hasVoted,
  onClose,
  onVote,
  onShare
}) => {
  if (!pandal) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const images = pandal.images && pandal.images.length > 0 ? pandal.images : [pandal.heroImage];

  // Google Maps direct directions URL
  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${pandal.coordinates.lat},${pandal.coordinates.lng}&destination_place_id=${encodeURIComponent(
    pandal.name
  )}`;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content-card"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '840px' }}
      >
        {/* Close Button */}
        <button
          id="btn-close-details-modal"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close details"
        >
          <X size={20} />
        </button>

        {/* Hero Image & Gallery Header */}
        <div style={{ position: 'relative', width: '100%', height: '320px', background: '#1A0407' }}>
          <img
            src={images[activeImageIndex]}
            alt={pandal.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/pandals/sreebhumi.jpg';
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(32, 6, 11, 0.95) 100%)'
            }}
          />

          {/* Floating Badges */}
          <div style={{ position: 'absolute', top: '1.25rem', left: '1.25rem', display: 'flex', gap: '0.5rem' }}>
            <span className="badge-category" style={{ fontSize: '0.85rem', padding: '0.35rem 0.85rem' }}>
              {pandal.categoryName}
            </span>
            <span
              style={{
                background: 'rgba(0, 0, 0, 0.65)',
                color: '#FFE082',
                border: '1px solid rgba(255, 224, 130, 0.4)',
                fontSize: '0.82rem',
                fontWeight: 700,
                padding: '0.35rem 0.75rem',
                borderRadius: 'var(--radius-full)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <Calendar size={13} />
              <span>প্রতিষ্ঠা: {toBengaliNumerals(pandal.establishedYear)}</span>
            </span>
          </div>

          {/* Title and Area on Image bottom */}
          <div style={{ position: 'absolute', bottom: '1.25rem', left: '1.5rem', right: '1.5rem' }}>
            <h1
              className="font-bengali-title"
              style={{ fontSize: '2.1rem', color: '#FFF', lineHeight: '1.2', marginBottom: '0.35rem' }}
            >
              {pandal.name}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#FFE082', fontSize: '0.95rem' }}>
              <MapPin size={16} />
              <span>{pandal.area} • {pandal.zoneName}</span>
            </div>
          </div>
        </div>

        {/* Gallery Thumbnails */}
        {images.length > 1 && (
          <div
            style={{
              display: 'flex',
              gap: '0.5rem',
              padding: '0.75rem 1.5rem',
              background: '#24060C',
              overflowX: 'auto'
            }}
          >
            {images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`Photo ${idx + 1}`}
                onClick={() => setActiveImageIndex(idx)}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/pandals/sreebhumi.jpg';
                }}
                style={{
                  width: '64px',
                  height: '48px',
                  borderRadius: 'var(--radius-sm)',
                  objectFit: 'cover',
                  cursor: 'pointer',
                  border: activeImageIndex === idx ? '2px solid var(--color-gold)' : '1px solid rgba(255,255,255,0.2)',
                  opacity: activeImageIndex === idx ? 1 : 0.6,
                  transition: 'all 0.2s'
                }}
              />
            ))}
          </div>
        )}

        {/* Modal Body Content */}
        <div style={{ padding: '1.75rem 1.5rem' }}>
          {/* Main Action Bar (Voting + Map Route + Share) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.5fr 1fr 1fr',
              gap: '0.75rem',
              marginBottom: '2rem',
              paddingBottom: '1.75rem',
              borderBottom: '1.5px solid var(--color-cream-border)'
            }}
          >
            {/* Big Vote Button */}
            <button
              id={`details-vote-btn-${pandal.id}`}
              className={`btn-hero-secondary ${hasVoted ? 'btn-card-voted' : ''}`}
              style={{
                width: '100%',
                padding: '0.85rem 1rem',
                fontSize: '1.05rem',
                justifyContent: 'center',
                background: hasVoted ? '#E8F5E9' : undefined,
                color: hasVoted ? '#2E7D32' : '#FFF'
              }}
              onClick={() => onVote(pandal)}
            >
              <Heart size={18} fill={hasVoted ? '#2E7D32' : '#FFF'} />
              <span>{hasVoted ? 'ভোট সংরক্ষিত আছে' : '❤️ এই পুজোকে ভোট দিন'}</span>
            </button>

            {/* Google Maps Route Button */}
            <a
              id={`details-directions-btn-${pandal.id}`}
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-card-details"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
                textDecoration: 'none',
                padding: '0.85rem 1rem',
                fontSize: '1rem',
                fontWeight: 700,
                background: 'var(--color-burgundy)',
                color: '#FFF',
                borderColor: 'var(--color-burgundy)'
              }}
            >
              <Navigation size={18} />
              <span>📍 পথ দেখুন</span>
            </a>

            {/* Share Button */}
            <button
              id={`details-share-btn-${pandal.id}`}
              className="btn-card-details"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
                padding: '0.85rem 1rem',
                fontSize: '1rem',
                fontWeight: 700,
                background: '#FFF',
                borderColor: 'var(--color-cream-border)'
              }}
              onClick={() => onShare(pandal)}
            >
              <Share2 size={18} />
              <span>↗️ শেয়ার</span>
            </button>
          </div>

          {/* Current Live Votes & Buzz */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'var(--color-cream-muted)',
              borderRadius: 'var(--radius-lg)',
              padding: '1rem 1.25rem',
              marginBottom: '2rem'
            }}
          >
            <div>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>বর্তমান সংগৃহীত ভোট</span>
              <div
                className="font-bengali-title"
                style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--color-crimson)', lineHeight: '1.2' }}
              >
                ❤️ {toBengaliNumerals(pandal.voteCount)} টি ভোট
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>ভিড়ের পূর্বাভাস</span>
              <div style={{ marginTop: '0.2rem' }}>
                <span className="crowd-status-pill crowd-peak" style={{ fontSize: '0.9rem', padding: '0.35rem 0.85rem' }}>
                  ● {pandal.visitingInfo.crowdLevel}
                </span>
              </div>
            </div>
          </div>

          {/* Theme & Story Concept */}
          <div style={{ marginBottom: '2rem' }}>
            <h3
              className="font-bengali-title"
              style={{ fontSize: '1.35rem', color: 'var(--color-burgundy)', marginBottom: '0.65rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <Sparkles size={18} color="var(--color-gold)" />
              <span>পুজোর ভাবনা ও থিম: {pandal.theme}</span>
            </h3>
            <p style={{ fontSize: '1rem', color: 'var(--color-text-primary)', lineHeight: '1.75', textAlign: 'justify' }}>
              {pandal.story}
            </p>
          </div>

          {/* Special Attractions List */}
          <div style={{ marginBottom: '2rem' }}>
            <h3
              className="font-bengali-title"
              style={{ fontSize: '1.35rem', color: 'var(--color-burgundy)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <Award size={18} color="var(--color-crimson)" />
              <span>বিশেষ আকর্ষণসমূহ</span>
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.65rem' }}>
              {pandal.specialAttractions.map((attraction, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    background: '#FFF',
                    border: '1px solid var(--color-cream-border)',
                    padding: '0.65rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.95rem',
                    color: 'var(--color-text-primary)'
                  }}
                >
                  <CheckCircle2 size={16} color="var(--color-crimson)" />
                  <span>{attraction}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Transit & Visiting Guide */}
          <div
            style={{
              background: '#FFF',
              border: '1.5px solid var(--color-cream-border)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.5rem',
              marginBottom: '1rem'
            }}
          >
            <h3
              className="font-bengali-title"
              style={{ fontSize: '1.35rem', color: 'var(--color-burgundy)', marginBottom: '1rem' }}
            >
              🧭 দর্শনার্থী গাইড ও কীভাবে পৌঁছাবেন
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-crimson)', fontWeight: '700', fontSize: '0.9rem', marginBottom: '0.2rem' }}>
                  <Train size={16} />
                  <span>নিকটবর্তী মেট্রো / রেল স্টেশন:</span>
                </div>
                <div style={{ fontSize: '0.95rem', color: 'var(--color-text-primary)' }}>
                  {pandal.visitingInfo.nearestMetro}
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-crimson)', fontWeight: '700', fontSize: '0.9rem', marginBottom: '0.2rem' }}>
                  <Clock size={16} />
                  <span>দর্শনের সেরা সময়:</span>
                </div>
                <div style={{ fontSize: '0.95rem', color: 'var(--color-text-primary)' }}>
                  {pandal.visitingInfo.bestTimeToVisit}
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-crimson)', fontWeight: '700', fontSize: '0.9rem', marginBottom: '0.2rem' }}>
                  <MapPin size={16} />
                  <span>ল্যান্ডমার্ক:</span>
                </div>
                <div style={{ fontSize: '0.95rem', color: 'var(--color-text-primary)' }}>
                  {pandal.visitingInfo.landmark}
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-crimson)', fontWeight: '700', fontSize: '0.9rem', marginBottom: '0.2rem' }}>
                  <Building size={16} />
                  <span>পুজো কমিটি:</span>
                </div>
                <div style={{ fontSize: '0.95rem', color: 'var(--color-text-primary)' }}>
                  {pandal.committee}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

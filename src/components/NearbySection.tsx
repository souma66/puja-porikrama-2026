import React, { useState } from 'react';
import { Pandal } from '../types';
import { PandalCard } from './PandalCard';
import { MapPin, Navigation, Compass, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import { calculateDistanceKm } from '../services/geoService';

interface NearbySectionProps {
  pandals: Pandal[];
  userVotedIds: string[];
  onViewDetails: (pandal: Pandal) => void;
  onVote: (pandal: Pandal) => void;
  onShare: (pandal: Pandal) => void;
  onOpenMap: () => void;
}

export const NearbySection: React.FC<NearbySectionProps> = ({
  pandals,
  userVotedIds,
  onViewDetails,
  onVote,
  onShare,
  onOpenMap
}) => {
  const [isLocating, setIsLocating] = useState(false);
  const [, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [nearbyPandals, setNearbyPandals] = useState<Pandal[]>([]);
  const [locationDenied, setLocationDenied] = useState(false);
  const [locationSuccess, setLocationSuccess] = useState(false);

  const handleGetLocation = () => {
    setIsLocating(true);
    setLocationDenied(false);
    setLocationSuccess(false);

    if (!('geolocation' in navigator)) {
      setLocationDenied(true);
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        setUserCoords(coords);

        const updated = pandals.map((p) => {
          const lat = p.coordinates?.lat ?? 22.5726;
          const lng = p.coordinates?.lng ?? 88.3639;
          const distance = calculateDistanceKm(coords.lat, coords.lng, lat, lng);
          return {
            ...p,
            distanceKm: distance
          };
        });

        // Sort by actual distance ascending (closest first)
        updated.sort((a, b) => (a.distanceKm || 0) - (b.distanceKm || 0));
        setNearbyPandals(updated.slice(0, 4));
        setLocationSuccess(true);
        setIsLocating(false);
      },
      (error) => {
        console.warn('Geolocation permission denied or error', error);
        setLocationDenied(true);
        setIsLocating(false);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  return (
    <section className="section-wrapper" style={{ background: '#FFFDF9' }}>
      <div className="app-container">
        {/* Nearby Banner & Trigger */}
        <div className="nearby-banner">
          <div style={{ maxWidth: '680px', margin: '0 auto' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#FFE082', fontWeight: '700', marginBottom: '0.5rem' }}>
              <Navigation size={18} color="#FFE082" />
              <span>স্মার্ট লোকেশন গাইড</span>
            </div>

            <h2 className="font-bengali-title" style={{ fontSize: '2.2rem', color: '#FFF', marginBottom: '0.75rem' }}>
              📍 আপনার আশেপাশের পুজো
            </h2>

            <p style={{ color: '#F8ECEE', fontSize: '1.1rem', lineHeight: '1.6' }}>
              “কাছেই কোথায় পুজো হচ্ছে, খুঁজে নিন এক ক্লিকেই।”
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', marginTop: '1.5rem' }}>
              <button
                id="btn-find-nearby-pandals"
                className="nearby-btn-locate"
                onClick={handleGetLocation}
                disabled={isLocating}
              >
                {isLocating ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    <span>লোকেশন খোঁজা হচ্ছে...</span>
                  </>
                ) : (
                  <>
                    <MapPin size={20} />
                    <span>কাছাকাছি পুজো খুঁজুন</span>
                  </>
                )}
              </button>

              <button
                id="btn-open-interactive-map"
                className="btn-card-details"
                style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  color: '#FFF',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  padding: '0.9rem 1.75rem',
                  fontSize: '1.05rem',
                  borderRadius: 'var(--radius-full)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
                onClick={onOpenMap}
              >
                <Compass size={18} />
                <span>ম্যাপে সমস্ত পুজো দেখুন 🗺️</span>
              </button>
            </div>

            {/* Permission Denied Message */}
            {locationDenied && (
              <div
                style={{
                  marginTop: '1.75rem',
                  background: 'rgba(0, 0, 0, 0.45)',
                  border: '1.5px solid #FFC107',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.75rem',
                  textAlign: 'center'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#FFE082', fontWeight: 700, fontSize: '0.98rem' }}>
                  <AlertCircle size={20} color="#FFD54F" />
                  <span>আপনার অবস্থান জানা যায়নি। এলাকা দিয়ে প্যান্ডেল খুঁজে দেখুন।</span>
                </div>
                <button
                  id="btn-return-normal-search"
                  className="btn-hero-primary"
                  style={{ display: 'inline-flex', padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}
                  onClick={onOpenMap}
                >
                  <span>এলাকা দিয়ে প্যান্ডেল খুঁজুন</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Display Nearest Results if detected */}
        {locationSuccess && nearbyPandals.length > 0 && (
          <div style={{ marginTop: '3.5rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <h3 className="font-bengali-title" style={{ fontSize: '1.6rem', color: 'var(--color-burgundy)' }}>
                📍 আপনার বর্তমান অবস্থানের সবচেয়ে কাছের পুজোসমূহ
              </h3>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
                প্রকৃত জিপিএস দূরত্বের ভিত্তিতে সাজানো
              </p>
            </div>

            <div className="pandal-grid">
              {nearbyPandals.map((pandal) => (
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
          </div>
        )}
      </div>
    </section>
  );
};

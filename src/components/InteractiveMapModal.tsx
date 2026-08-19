import React, { useState } from 'react';
import { Pandal, ZoneId } from '../types';
import { ZONES_DATA } from '../data/categoriesData';
import { X, MapPin, Navigation } from 'lucide-react';

interface InteractiveMapModalProps {
  pandals: Pandal[];
  onViewDetails: (pandal: Pandal) => void;
  onClose: () => void;
}

export const InteractiveMapModal: React.FC<InteractiveMapModalProps> = ({
  pandals,
  onViewDetails,
  onClose
}) => {
  const [selectedZone, setSelectedZone] = useState<ZoneId>('all');
  const [selectedPandal, setSelectedPandal] = useState<Pandal | null>(pandals[0] || null);

  const filtered = selectedZone === 'all' ? pandals : pandals.filter((p) => p.zone === selectedZone);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content-card"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '920px', padding: '1.5rem' }}
      >
        <button className="modal-close-btn" onClick={onClose}>
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div style={{ marginBottom: '1.25rem' }}>
          <h2 className="font-bengali-title" style={{ fontSize: '1.75rem', color: 'var(--color-burgundy)', marginBottom: '0.25rem' }}>
            🗺️ কলকাতা পুজো পরিক্রমা ম্যাপ গাইড ২০২৬
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem' }}>
            এলাকা নির্বাচন করুন এবং প্যান্ডেলের অবস্থানে ক্লিক করে রুট ও বিবরণ দেখুন
          </p>
        </div>

        {/* Zone Filters */}
        <div style={{ display: 'flex', gap: '0.4rem', overflowX: 'auto', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
          {ZONES_DATA.map((z) => (
            <button
              key={z.id}
              onClick={() => setSelectedZone(z.id as ZoneId)}
              style={{
                background: selectedZone === z.id ? 'var(--color-burgundy)' : 'var(--color-cream-muted)',
                color: selectedZone === z.id ? '#FFF' : 'var(--color-text-primary)',
                border: '1px solid var(--color-cream-border)',
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.85rem',
                fontWeight: '600',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              {z.name}
            </button>
          ))}
        </div>

        {/* Visual Map Canvas / List Split */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem', minHeight: '380px' }}>
          {/* Left: Interactive Pandal Pin Cards */}
          <div
            style={{
              maxHeight: '420px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.65rem',
              paddingRight: '0.5rem'
            }}
          >
            {filtered.map((pandal) => {
              const isSelected = selectedPandal?.id === pandal.id;
              return (
                <div
                  key={pandal.id}
                  onClick={() => setSelectedPandal(pandal)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    background: isSelected ? 'rgba(74, 14, 23, 0.08)' : '#FFF',
                    border: isSelected ? '2px solid var(--color-gold)' : '1px solid var(--color-cream-border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '0.75rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <img
                    src={pandal.heroImage}
                    alt={pandal.name}
                    style={{ width: '56px', height: '56px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/pandals/sreebhumi.jpg';
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontFamily: 'var(--font-bengali-title)', fontSize: '1.05rem', color: 'var(--color-burgundy)' }}>
                      {pandal.name}
                    </h4>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                      📍 {pandal.area} • <span style={{ color: 'var(--color-crimson)', fontWeight: '700' }}>{pandal.categoryName}</span>
                    </div>
                  </div>
                  <div style={{ color: isSelected ? 'var(--color-crimson)' : '#A0AEC0' }}>
                    <MapPin size={22} fill={isSelected ? 'var(--color-crimson)' : 'none'} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Selected Pandal Preview Card & Navigation Route Launcher */}
          {selectedPandal && (
            <div
              style={{
                background: '#FFF',
                border: '1.5px solid var(--color-gold)',
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-md)',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <div style={{ height: '170px', position: 'relative', background: '#1A0407' }}>
                <img
                  src={selectedPandal.heroImage}
                  alt={selectedPandal.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/pandals/sreebhumi.jpg';
                  }}
                />
                <div style={{ position: 'absolute', bottom: '0.75rem', left: '1rem', right: '1rem' }}>
                  <h3 className="font-bengali-title" style={{ color: '#FFF', fontSize: '1.35rem', textShadow: '0 2px 6px rgba(0,0,0,0.8)' }}>
                    {selectedPandal.name}
                  </h3>
                </div>
              </div>

              <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.65rem' }}>
                    <span className="badge-category">{selectedPandal.categoryName}</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>{selectedPandal.zoneName}</span>
                  </div>

                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-primary)', marginBottom: '0.75rem', lineHeight: '1.5' }}>
                    <strong>থিম:</strong> {selectedPandal.theme}
                  </p>

                  <div style={{ background: 'var(--color-cream-muted)', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', fontSize: '0.85rem', marginBottom: '1rem' }}>
                    <div>🚇 <strong>মেট্রো:</strong> {selectedPandal.visitingInfo.nearestMetro}</div>
                    <div>🎯 <strong>ল্যান্ডমার্ক:</strong> {selectedPandal.visitingInfo.landmark}</div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                  <button
                    className="btn-card-details"
                    onClick={() => {
                      onViewDetails(selectedPandal);
                      onClose();
                    }}
                  >
                    সম্পূর্ণ বিবরণ
                  </button>

                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${selectedPandal.coordinates.lat},${selectedPandal.coordinates.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-hero-primary"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.35rem',
                      padding: '0.5rem',
                      fontSize: '0.9rem',
                      textDecoration: 'none'
                    }}
                  >
                    <Navigation size={16} />
                    <span>গুগল ম্যাপে যান</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

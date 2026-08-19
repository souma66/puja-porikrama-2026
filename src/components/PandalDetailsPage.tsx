import React, { useState, useEffect, useMemo } from 'react';
import { Pandal } from '../types';
import {
  Heart,
  MapPin,
  Train,
  Clock,
  Navigation,
  Share2,
  CheckCircle2,
  Calendar,
  Building,
  Sparkles,
  Flame,
  ChevronLeft,
  ChevronRight,
  X,
  Copy,
  Check,
  Compass,
  ArrowLeft,
  Info
} from 'lucide-react';
import { toBengaliNumerals } from '../services/geoService';

interface PandalDetailsPageProps {
  pandalId: string;
  allPandals: Pandal[];
  userVotedIds: string[];
  onVote: (pandal: Pandal) => void;
  onNavigatePandals: () => void;
  onNavigateHome: () => void;
  onSelectPandal: (pandal: Pandal) => void;
}

export const PandalDetailsPage: React.FC<PandalDetailsPageProps> = ({
  pandalId,
  allPandals,
  userVotedIds,
  onVote,
  onNavigatePandals,
  onNavigateHome,
  onSelectPandal
}) => {
  // Find target pandal
  const pandal = useMemo(() => {
    return allPandals.find((p) => p.id === pandalId) || null;
  }, [pandalId, allPandals]);

  // Gallery state
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [linkCopied, setLinkCopied] = useState(false);

  const images = useMemo(() => {
    if (!pandal) return [];
    return pandal.images && pandal.images.length > 0 ? pandal.images : [pandal.heroImage];
  }, [pandal]);

  const hasVoted = useMemo(() => {
    return pandal ? userVotedIds.includes(pandal.id) : false;
  }, [pandal, userVotedIds]);

  // Related Pandals (4 pandals: prefer same zone or category, excluding current)
  const relatedPandals = useMemo(() => {
    if (!pandal) return [];
    const sameZone = allPandals.filter((p) => p.id !== pandal.id && p.zone === pandal.zone);
    const sameCategory = allPandals.filter(
      (p) => p.id !== pandal.id && p.category === pandal.category && !sameZone.some((sz) => sz.id === p.id)
    );
    const others = allPandals.filter(
      (p) =>
        p.id !== pandal.id &&
        !sameZone.some((sz) => sz.id === p.id) &&
        !sameCategory.some((sc) => sc.id === p.id)
    );
    return [...sameZone, ...sameCategory, ...others].slice(0, 4);
  }, [pandal, allPandals]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % images.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, images.length]);

  // Scroll to top when pandalId changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedPhotoIndex(0);
  }, [pandalId]);

  // Share handlers
  const pageUrl = window.location.href;
  const shareText = pandal
    ? `🌸 কলকাতার সেরা পুজো পরিক্রমা ২০২৬: ${pandal.name} (${pandal.area}) - থিম: ${pandal.theme}। ঘুরে দেখুন এবং আপনার পছন্দের পুজোকে ভোট দিন!`
    : 'পুজো পরিক্রমা ২০২৬';

  const handleShareWhatsApp = () => {
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText} ${pageUrl}`)}`, '_blank');
  };

  const handleShareFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`, '_blank');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(pageUrl);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 3000);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: pandal ? pandal.name : 'পুজো পরিক্রমা ২০২৬',
          text: shareText,
          url: pageUrl
        });
      } catch (err) {
        console.log('Share canceled or failed', err);
      }
    } else {
      handleCopyLink();
    }
  };

  // 404 / Invalid Pandal ID Error State
  if (!pandal) {
    return (
      <div className="section-wrapper" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
        <div className="app-container" style={{ textAlign: 'center', width: '100%' }}>
          <div
            style={{
              maxWidth: '560px',
              margin: '0 auto',
              padding: '4rem 2rem',
              background: '#FFF',
              borderRadius: 'var(--radius-xl)',
              border: '2px dashed var(--color-cream-border)',
              boxShadow: 'var(--shadow-md)'
            }}
          >
            <div style={{ fontSize: '4rem', marginBottom: '1.25rem' }}>🪔</div>
            <h1
              className="font-bengali-title"
              style={{ fontSize: '2rem', color: 'var(--color-burgundy)', marginBottom: '0.75rem' }}
            >
              দুঃখিত, এই প্যান্ডেলটি খুঁজে পাওয়া যায়নি।
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem', fontSize: '1.05rem', lineHeight: '1.6' }}>
              সম্ভবত লিঙ্কটি পরিবর্তিত হয়েছে অথবা প্যান্ডেলটির নাম ভুল দেওয়া হয়েছে। অনুগ্রহ করে আমাদের মূল ডিরেক্টরি থেকে প্যান্ডেল অনুসন্ধান করুন।
            </p>
            <button
              id="btn-return-explorer-404"
              className="btn-hero-primary"
              style={{ display: 'inline-flex', padding: '0.85rem 2rem' }}
              onClick={onNavigatePandals}
            >
              <Compass size={20} />
              <span>প্যান্ডেল ঘুরে দেখুন</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Google Maps Directions link
  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${pandal.coordinates.lat},${pandal.coordinates.lng}&destination_place_id=${encodeURIComponent(
    pandal.name
  )}`;

  return (
    <div className="pandal-details-page" style={{ paddingBottom: '5rem' }}>
      {/* 1. Breadcrumb Navigation */}
      <div style={{ background: '#2D0810', borderBottom: '1px solid rgba(212, 175, 55, 0.25)', padding: '0.85rem 0' }}>
        <div className="app-container">
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.92rem',
              color: '#F8ECEE',
              flexWrap: 'wrap'
            }}
          >
            <button
              onClick={onNavigateHome}
              style={{ background: 'none', border: 'none', color: '#FFE082', cursor: 'pointer', fontWeight: 600, padding: 0 }}
            >
              হোম
            </button>
            <span style={{ color: 'rgba(255,255,255,0.4)' }}>/</span>
            <button
              onClick={onNavigatePandals}
              style={{ background: 'none', border: 'none', color: '#FFE082', cursor: 'pointer', fontWeight: 600, padding: 0 }}
            >
              প্যান্ডেল
            </button>
            <span style={{ color: 'rgba(255,255,255,0.4)' }}>/</span>
            <span style={{ color: '#FFF', fontWeight: 700 }}>{pandal.name}</span>
          </nav>
        </div>
      </div>

      {/* 2. Large Cinematic Pandal Hero */}
      <div
        style={{
          position: 'relative',
          minHeight: '440px',
          background: '#1A0407',
          display: 'flex',
          alignItems: 'flex-end',
          overflow: 'hidden'
        }}
      >
        <img
          src={images[selectedPhotoIndex] || pandal.heroImage}
          alt={pandal.name}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/pandals/sreebhumi.jpg';
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(20, 3, 6, 0.35) 0%, rgba(42, 6, 12, 0.75) 60%, rgba(20, 3, 6, 0.98) 100%)'
          }}
        />

        <div className="app-container" style={{ position: 'relative', zIndex: 10, width: '100%', paddingBottom: '2.5rem', paddingTop: '4rem' }}>
          {/* Hero Badges */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
            <span className="badge-category" style={{ fontSize: '0.9rem', padding: '0.35rem 0.95rem' }}>
              {pandal.categoryName}
            </span>

            {pandal.trending ? (
              <span className="badge-trending" style={{ fontSize: '0.85rem', padding: '0.35rem 0.85rem' }}>
                <Flame size={14} fill="#FFF" />
                <span>🔥 এখন ট্রেন্ডিং</span>
              </span>
            ) : pandal.featured ? (
              <span
                style={{
                  background: 'linear-gradient(135deg, #B8860B 0%, #D4AF37 100%)',
                  color: '#FFF',
                  fontSize: '0.85rem',
                  fontWeight: 800,
                  padding: '0.35rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  border: '1px solid rgba(255,255,255,0.4)',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.4)'
                }}
              >
                <Sparkles size={14} fill="#FFF" />
                <span>✨ Featured</span>
              </span>
            ) : null}

            <span
              style={{
                background: 'rgba(0,0,0,0.6)',
                color: '#FFE082',
                border: '1px solid rgba(255, 224, 130, 0.4)',
                fontSize: '0.85rem',
                fontWeight: 700,
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <Calendar size={14} />
              <span>প্রতিষ্ঠা: {toBengaliNumerals(pandal.establishedYear)}</span>
            </span>
          </div>

          {/* Hero Main Titles */}
          <h1
            className="font-bengali-title"
            style={{
              fontSize: '2.8rem',
              color: '#FFFFFF',
              lineHeight: '1.15',
              marginBottom: '0.65rem',
              textShadow: '0 4px 18px rgba(0,0,0,0.7)'
            }}
          >
            {pandal.name}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#FFE082', fontSize: '1.1rem', flexWrap: 'wrap' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <MapPin size={18} color="#FFD54F" />
              <span>📍 {pandal.area}</span>
            </span>
            <span>•</span>
            <span>{pandal.zoneName}</span>
          </div>
        </div>
      </div>

      {/* Main Content Layout Grid */}
      <div className="app-container" style={{ marginTop: '2.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.25rem', alignItems: 'start' }}>
          {/* Left Column: Story, Theme, Gallery, Location */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {/* 3. Pandal Story (🌺 এই পুজোর গল্প) */}
            <div
              style={{
                background: '#FFF',
                border: '1.5px solid var(--color-cream-border)',
                borderRadius: 'var(--radius-xl)',
                padding: '2rem',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                <span style={{ fontSize: '1.75rem' }}>🌺</span>
                <h2 className="font-bengali-title" style={{ fontSize: '1.75rem', color: 'var(--color-burgundy)' }}>
                  এই পুজোর গল্প
                </h2>
              </div>
              <p
                style={{
                  fontSize: '1.1rem',
                  lineHeight: '1.85',
                  color: 'var(--color-text-primary)',
                  textAlign: 'justify',
                  marginBottom: '1.25rem'
                }}
              >
                {pandal.story}
              </p>
              <div
                style={{
                  borderLeft: '4px solid var(--color-gold)',
                  background: 'var(--color-cream-muted)',
                  padding: '1rem 1.25rem',
                  borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                  fontSize: '1rem',
                  color: 'var(--color-burgundy)',
                  fontWeight: 600,
                  fontStyle: 'italic'
                }}
              >
                “{pandal.description}”
              </div>
            </div>

            {/* 4. Theme Section (🎨 এবারের ভাবনা) */}
            <div
              style={{
                background: '#FFF',
                border: '1.5px solid var(--color-cream-border)',
                borderRadius: 'var(--radius-xl)',
                padding: '2rem',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                <span style={{ fontSize: '1.75rem' }}>🎨</span>
                <h2 className="font-bengali-title" style={{ fontSize: '1.75rem', color: 'var(--color-burgundy)' }}>
                  এবারের ভাবনা
                </h2>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '0.88rem', color: 'var(--color-crimson)', fontWeight: 700 }}>থিমের শিরোনাম</span>
                <h3 className="font-bengali-title" style={{ fontSize: '1.4rem', color: 'var(--color-burgundy)', marginTop: '0.2rem' }}>
                  ✨ {pandal.theme}
                </h3>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
                <div style={{ background: 'var(--color-cream-muted)', padding: '1.25rem', borderRadius: 'var(--radius-lg)' }}>
                  <div style={{ fontWeight: 800, color: 'var(--color-burgundy)', marginBottom: '0.4rem', fontSize: '1rem' }}>
                    💡 থিম কনসেপ্ট (Concept)
                  </div>
                  <p style={{ fontSize: '0.95rem', color: 'var(--color-text-primary)', lineHeight: '1.6' }}>
                    {pandal.concept || `${pandal.theme} এর রূপায়ণে সমাজ, প্রকৃতি ও সনাতন সংস্কৃতির মেলবন্ধন ঘটানো হয়েছে।`}
                  </p>
                </div>

                <div style={{ background: 'var(--color-cream-muted)', padding: '1.25rem', borderRadius: 'var(--radius-lg)' }}>
                  <div style={{ fontWeight: 800, color: 'var(--color-burgundy)', marginBottom: '0.4rem', fontSize: '1rem' }}>
                    🌟 অনুপ্রেরণা ও উপাদান (Inspiration)
                  </div>
                  <p style={{ fontSize: '0.95rem', color: 'var(--color-text-primary)', lineHeight: '1.6' }}>
                    {pandal.inspiration || `বাংলার ঐতিহ্যবাহী কারুশিল্প, আলোকচিত্র ও সুপ্রাচীন শিল্পীদের শ্রমের প্রতি আন্তরিক শ্রদ্ধার্ঘ্য।`}
                  </p>
                </div>
              </div>
            </div>

            {/* 5. Photo Gallery (📸 প্যান্ডেলের ছবি) */}
            <div
              style={{
                background: '#FFF',
                border: '1.5px solid var(--color-cream-border)',
                borderRadius: 'var(--radius-xl)',
                padding: '2rem',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '1.75rem' }}>📸</span>
                  <h2 className="font-bengali-title" style={{ fontSize: '1.75rem', color: 'var(--color-burgundy)' }}>
                    প্যান্ডেলের ছবি
                  </h2>
                </div>
                {images.length > 0 && (
                  <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                    (বড় করে দেখতে ছবিতে ক্লিক করুন)
                  </span>
                )}
              </div>

              {images.length > 0 ? (
                <>
                  {/* Large Featured / Main Image */}
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      height: '340px',
                      borderRadius: 'var(--radius-lg)',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      background: '#1A0407',
                      marginBottom: '1rem'
                    }}
                    onClick={() => {
                      setLightboxIndex(selectedPhotoIndex);
                      setIsLightboxOpen(true);
                    }}
                  >
                    <img
                      src={images[selectedPhotoIndex] || pandal.heroImage}
                      alt={`${pandal.name} ছবি`}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      loading="lazy"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/pandals/sreebhumi.jpg';
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '0.75rem',
                        right: '0.75rem',
                        background: 'rgba(0,0,0,0.7)',
                        color: '#FFE082',
                        padding: '0.3rem 0.75rem',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.82rem',
                        fontWeight: 700
                      }}
                    >
                      🔍 ফুলস্ক্রিন দেখুন ({toBengaliNumerals(selectedPhotoIndex + 1)}/{toBengaliNumerals(images.length)})
                    </div>
                  </div>

                  {/* Thumbnails Row (Swipeable on mobile) */}
                  {images.length > 1 && (
                    <div
                      style={{
                        display: 'flex',
                        gap: '0.75rem',
                        overflowX: 'auto',
                        paddingBottom: '0.5rem',
                        scrollbarWidth: 'none'
                      }}
                    >
                      {images.map((img, idx) => (
                        <div
                          key={idx}
                          onClick={() => setSelectedPhotoIndex(idx)}
                          style={{
                            position: 'relative',
                            width: '95px',
                            height: '68px',
                            flexShrink: 0,
                            borderRadius: 'var(--radius-md)',
                            overflow: 'hidden',
                            cursor: 'pointer',
                            border: selectedPhotoIndex === idx ? '2.5px solid var(--color-gold)' : '1.5px solid var(--color-cream-border)',
                            opacity: selectedPhotoIndex === idx ? 1 : 0.65,
                            transition: 'all 0.2s'
                          }}
                        >
                          <img
                            src={img}
                            alt={`থাম্বনেল ${idx + 1}`}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            loading="lazy"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = '/pandals/sreebhumi.jpg';
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--color-text-secondary)', background: 'var(--color-cream-muted)', borderRadius: 'var(--radius-lg)' }}>
                  🌸 এই প্যান্ডেলের ছবি শীঘ্রই আসছে।
                </div>
              )}
            </div>

            {/* 6. Location Section (📍 কোথায় এই পুজো?) */}
            <div
              style={{
                background: '#FFF',
                border: '1.5px solid var(--color-cream-border)',
                borderRadius: 'var(--radius-xl)',
                padding: '2rem',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                <span style={{ fontSize: '1.75rem' }}>📍</span>
                <h2 className="font-bengali-title" style={{ fontSize: '1.75rem', color: 'var(--color-burgundy)' }}>
                  কোথায় এই পুজো?
                </h2>
              </div>

              {pandal.coordinates && pandal.coordinates.lat ? (
                <>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '1.5rem' }}>
                    <div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--color-crimson)', fontWeight: 700, marginBottom: '0.2rem' }}>
                        পূর্ণাঙ্গ ঠিকানা:
                      </div>
                      <div style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--color-burgundy)' }}>
                        {pandal.address || `${pandal.area}, ${pandal.city || 'কলকাতা'}, ${pandal.state || 'পশ্চিমবঙ্গ'}`}
                      </div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                        {pandal.zoneName}
                      </div>
                    </div>

                    <div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--color-crimson)', fontWeight: 700, marginBottom: '0.2rem' }}>
                        নিকটবর্তী ল্যান্ডমার্ক:
                      </div>
                      <div style={{ fontSize: '1rem', color: 'var(--color-text-primary)' }}>
                        {pandal.visitingInfo?.landmark || pandal.area}
                      </div>
                    </div>

                    <div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--color-crimson)', fontWeight: 700, marginBottom: '0.2rem' }}>
                        মেট্রো / রেল যোগাযোগ:
                      </div>
                      <div style={{ fontSize: '1rem', color: 'var(--color-text-primary)' }}>
                        🚇 {pandal.visitingInfo?.nearestMetro || 'নিকটবর্তী মেট্রো স্টেশন'}
                      </div>
                    </div>
                  </div>

                  {/* Interactive OpenStreetMap Pin for this specific Pandal */}
                  <div
                    style={{
                      height: '190px',
                      width: '100%',
                      borderRadius: 'var(--radius-md)',
                      overflow: 'hidden',
                      border: '1px solid var(--color-cream-border)',
                      marginBottom: '1.5rem'
                    }}
                  >
                    <iframe
                      title={`${pandal.name} লোকেশন ম্যাপ`}
                      width="100%"
                      height="100%"
                      frameBorder="0"
                      scrolling="no"
                      marginHeight={0}
                      marginWidth={0}
                      src={`https://www.openstreetmap.org/export/embed.html?bbox=${pandal.coordinates.lng - 0.009}%2C${pandal.coordinates.lat - 0.007}%2C${pandal.coordinates.lng + 0.009}%2C${pandal.coordinates.lat + 0.007}&layer=mapnik&marker=${pandal.coordinates.lat}%2C${pandal.coordinates.lng}`}
                      style={{ border: 0 }}
                    />
                  </div>

                  {/* Google Maps Route Launch Button */}
                  <a
                    id="btn-pandal-google-maps"
                    href={pandal.googleMapsUrl || `https://www.google.com/maps/dir/?api=1&destination=${pandal.coordinates.lat},${pandal.coordinates.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-hero-primary"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.85rem 1.75rem',
                      fontSize: '1rem',
                      textDecoration: 'none'
                    }}
                  >
                    <Navigation size={18} />
                    <span>🧭 পথ দেখুন (গুগল ম্যাপস)</span>
                  </a>
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--color-text-secondary)', background: 'var(--color-cream-muted)', borderRadius: 'var(--radius-lg)' }}>
                  📍 এই প্যান্ডেলের লোকেশন শীঘ্রই আপডেট করা হবে।
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Sticky Voting Panel, Puja Info Card, Share Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* 7. Prominent Voting Panel (❤️ এই পুজোকে ভোট দিন) */}
            <div
              style={{
                background: 'linear-gradient(135deg, #4A0E17 0%, #2A060C 100%)',
                border: '2px solid var(--color-gold)',
                borderRadius: 'var(--radius-xl)',
                padding: '2rem 1.75rem',
                color: '#FFF',
                textAlign: 'center',
                boxShadow: 'var(--shadow-lg)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: '-20px',
                  right: '-20px',
                  width: '100px',
                  height: '100px',
                  background: 'radial-gradient(circle, rgba(212, 175, 55, 0.25) 0%, transparent 70%)',
                  borderRadius: '50%'
                }}
              />

              <div style={{ fontSize: '2.75rem', marginBottom: '0.5rem' }}>❤️</div>
              <h2 className="font-bengali-title" style={{ fontSize: '1.75rem', color: '#FFF', marginBottom: '0.35rem' }}>
                এই পুজোকে ভোট দিন
              </h2>
              <p style={{ color: '#F4E29F', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
                আপনার পছন্দই তৈরি করবে সেরার তালিকা।
              </p>

              {/* Vote Count Highlight */}
              <div
                style={{
                  background: 'rgba(0, 0, 0, 0.4)',
                  border: '1px solid rgba(212, 175, 55, 0.3)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1rem',
                  marginBottom: '1.5rem'
                }}
              >
                <div
                  className="font-bengali-title"
                  style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--color-gold-light)', lineHeight: '1.1' }}
                >
                  {toBengaliNumerals(pandal.voteCount)}
                </div>
                <div style={{ fontSize: '0.85rem', color: '#F8ECEE' }}>জনের পছন্দ</div>
              </div>

              {/* Big Vote CTA Button */}
              <button
                id={`details-vote-btn-${pandal.id}`}
                className={`btn-hero-secondary ${hasVoted ? 'btn-card-voted' : ''}`}
                style={{
                  width: '100%',
                  padding: '0.95rem',
                  fontSize: '1.15rem',
                  justifyContent: 'center',
                  background: hasVoted ? '#E8F5E9' : undefined,
                  color: hasVoted ? '#2E7D32' : '#FFF',
                  borderColor: hasVoted ? '#2E7D32' : undefined
                }}
                onClick={() => onVote(pandal)}
              >
                <Heart size={20} fill={hasVoted ? '#2E7D32' : '#FFF'} />
                <span>{hasVoted ? '❤️ ভোট দেওয়া হয়েছে' : '❤️ ভোট দিন'}</span>
              </button>
            </div>

            {/* 8. Puja Information Card (🪔 পুজোর তথ্য) */}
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
                <span style={{ fontSize: '1.5rem' }}>🪔</span>
                <h3 className="font-bengali-title" style={{ fontSize: '1.4rem', color: 'var(--color-burgundy)' }}>
                  পুজোর তথ্য
                </h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--color-cream-muted)', paddingBottom: '0.6rem' }}>
                  <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>পুজো কমিটি:</span>
                  <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-burgundy)', textAlign: 'right' }}>
                    {pandal.committee}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--color-cream-muted)', paddingBottom: '0.6rem' }}>
                  <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>এলাকা:</span>
                  <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                    {pandal.area}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--color-cream-muted)', paddingBottom: '0.6rem' }}>
                  <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>দর্শনের সেরা সময়:</span>
                  <span style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                    {pandal.visitingInfo.bestTimeToVisit}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--color-cream-muted)', paddingBottom: '0.6rem' }}>
                  <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>ভিড়ের পূর্বাভাস:</span>
                  <span className="crowd-status-pill crowd-peak" style={{ fontSize: '0.85rem' }}>
                    ● {pandal.visitingInfo.crowdLevel}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--color-cream-muted)', paddingBottom: '0.6rem' }}>
                  <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>প্রবেশ মূল্য:</span>
                  <span style={{ fontSize: '0.92rem', fontWeight: 700, color: '#2E7D32' }}>
                    {pandal.visitingInfo.entryFee}
                  </span>
                </div>
              </div>

              {/* Special Attractions List */}
              <div style={{ marginTop: '1.25rem' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.65rem' }}>
                  ✨ বিশেষ আকর্ষণ:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  {pandal.specialAttractions.map((attraction, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        fontSize: '0.88rem',
                        color: 'var(--color-text-primary)'
                      }}
                    >
                      <CheckCircle2 size={15} color="var(--color-crimson)" style={{ flexShrink: 0 }} />
                      <span>{attraction}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 9. Share Section (↗️ বন্ধুদের সঙ্গে ভাগ করুন) */}
            <div
              style={{
                background: '#FFF',
                border: '1.5px solid var(--color-cream-border)',
                borderRadius: 'var(--radius-xl)',
                padding: '1.75rem',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '1.5rem' }}>↗️</span>
                <h3 className="font-bengali-title" style={{ fontSize: '1.4rem', color: 'var(--color-burgundy)' }}>
                  বন্ধুদের সঙ্গে ভাগ করুন
                </h3>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
                {/* WhatsApp */}
                <button
                  id="btn-share-whatsapp"
                  onClick={handleShareWhatsApp}
                  style={{
                    background: '#25D366',
                    color: '#FFF',
                    border: 'none',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.65rem',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.35rem'
                  }}
                >
                  <span>💬 WhatsApp</span>
                </button>

                {/* Facebook */}
                <button
                  id="btn-share-facebook"
                  onClick={handleShareFacebook}
                  style={{
                    background: '#1877F2',
                    color: '#FFF',
                    border: 'none',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.65rem',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.35rem'
                  }}
                >
                  <span>📘 Facebook</span>
                </button>
              </div>

              {/* Copy Link button */}
              <button
                id="btn-copy-pandal-link"
                onClick={handleCopyLink}
                style={{
                  width: '100%',
                  background: linkCopied ? '#E8F5E9' : 'var(--color-cream-muted)',
                  color: linkCopied ? '#2E7D32' : 'var(--color-burgundy)',
                  border: linkCopied ? '1.5px solid #2E7D32' : '1px solid var(--color-cream-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.65rem',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem',
                  transition: 'all 0.2s'
                }}
              >
                {linkCopied ? <Check size={16} color="#2E7D32" /> : <Copy size={16} />}
                <span>{linkCopied ? 'লিংক কপি হয়েছে!' : '🔗 লিংক কপি করুন'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* 10. Related Pandals (🌺 কাছাকাছি আরও পুজো) */}
        {relatedPandals.length > 0 && (
          <div style={{ marginTop: '4.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.75rem' }}>
              <span style={{ fontSize: '1.8rem' }}>🌺</span>
              <h2 className="font-bengali-title" style={{ fontSize: '1.85rem', color: 'var(--color-burgundy)' }}>
                কাছাকাছি আরও পুজো
              </h2>
            </div>

            <div className="pandal-grid">
              {relatedPandals.map((rp) => (
                <div key={rp.id} className="pandal-card">
                  <div
                    className="card-image-wrap"
                    onClick={() => onSelectPandal(rp)}
                    style={{ cursor: 'pointer', height: '180px' }}
                  >
                    <img
                      src={rp.heroImage}
                      alt={rp.name}
                      className="card-img"
                      loading="lazy"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/pandals/sreebhumi.jpg';
                      }}
                    />
                    <div className="card-gradient-overlay" />
                    <div className="card-top-badges">
                      <span className="badge-category">{rp.categoryName}</span>
                    </div>
                    <div className="card-bottom-info">
                      <div className="card-location-tag">
                        <MapPin size={13} color="#FFD54F" />
                        <span>{rp.area}</span>
                      </div>
                    </div>
                  </div>

                  <div className="card-body" style={{ padding: '1rem' }}>
                    <h4
                      className="card-title"
                      style={{ fontSize: '1.15rem', cursor: 'pointer' }}
                      onClick={() => onSelectPandal(rp)}
                    >
                      {rp.name}
                    </h4>
                    <span className="card-theme-tag" style={{ fontSize: '0.82rem', marginBottom: '0.75rem' }}>
                      ✨ {rp.theme}
                    </span>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: '0.5rem' }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-crimson)' }}>
                        ❤️ {toBengaliNumerals(rp.voteCount)} ভোট
                      </div>
                      <button
                        className="btn-card-details"
                        style={{ padding: '0.35rem 0.75rem', fontSize: '0.82rem' }}
                        onClick={() => onSelectPandal(rp)}
                      >
                        বিস্তারিত দেখুন
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 11. Mobile Sticky Bottom Voting CTA */}
      <div
        className="mobile-sticky-vote-bar"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'rgba(42, 6, 12, 0.98)',
          backdropFilter: 'blur(16px)',
          borderTop: '2px solid var(--color-gold)',
          padding: '0.75rem 1.25rem',
          zIndex: 90,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          boxShadow: '0 -4px 20px rgba(0,0,0,0.5)'
        }}
      >
        <div style={{ color: '#FFF' }}>
          <div style={{ fontSize: '0.78rem', color: '#F4E29F' }}>মোট ভোট</div>
          <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--color-gold-light)' }}>
            ❤️ {toBengaliNumerals(pandal.voteCount)}
          </div>
        </div>

        <button
          className={`btn-hero-secondary ${hasVoted ? 'btn-card-voted' : ''}`}
          style={{
            flex: 1,
            maxWidth: '260px',
            padding: '0.65rem 1rem',
            fontSize: '0.95rem',
            justifyContent: 'center',
            background: hasVoted ? '#E8F5E9' : undefined,
            color: hasVoted ? '#2E7D32' : '#FFF'
          }}
          onClick={() => onVote(pandal)}
        >
          <Heart size={16} fill={hasVoted ? '#2E7D32' : '#FFF'} />
          <span>{hasVoted ? '❤️ ভোট দেওয়া হয়েছে' : '❤️ এই পুজোকে ভোট দিন'}</span>
        </button>
      </div>

      {/* 12. Fullscreen Photo Gallery Lightbox */}
      {isLightboxOpen && (
        <div
          className="lightbox-backdrop"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(10, 2, 4, 0.96)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(12px)'
          }}
          onClick={() => setIsLightboxOpen(false)}
        >
          {/* Close Button */}
          <button
            id="btn-close-lightbox"
            onClick={() => setIsLightboxOpen(false)}
            style={{
              position: 'absolute',
              top: '1.5rem',
              right: '1.5rem',
              background: 'rgba(255, 255, 255, 0.15)',
              border: '1px solid rgba(255,255,255,0.3)',
              color: '#FFF',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 1010
            }}
          >
            <X size={22} />
          </button>

          {/* Photo Counter */}
          <div
            style={{
              position: 'absolute',
              top: '1.5rem',
              left: '1.5rem',
              color: '#FFE082',
              fontSize: '1rem',
              fontWeight: 700,
              zIndex: 1010
            }}
          >
            ছবি {toBengaliNumerals(lightboxIndex + 1)} / {toBengaliNumerals(images.length)}
          </div>

          {/* Previous Button */}
          {images.length > 1 && (
            <button
              id="btn-lightbox-prev"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev - 1 + images.length) % images.length);
              }}
              style={{
                position: 'absolute',
                left: '1.5rem',
                background: 'rgba(0, 0, 0, 0.6)',
                border: '1px solid rgba(212, 175, 55, 0.4)',
                color: '#FFF',
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 1010
              }}
            >
              <ChevronLeft size={28} />
            </button>
          )}

          {/* Lightbox Center Image */}
          <div
            style={{ maxWidth: '90vw', maxHeight: '85vh', position: 'relative' }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[lightboxIndex]}
              alt={`${pandal.name} - পূর্ণাঙ্গ ছবি`}
              style={{
                maxWidth: '100%',
                maxHeight: '85vh',
                objectFit: 'contain',
                borderRadius: 'var(--radius-lg)',
                boxShadow: '0 8px 36px rgba(0, 0, 0, 0.8)'
              }}
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/pandals/sreebhumi.jpg';
              }}
            />
          </div>

          {/* Next Button */}
          {images.length > 1 && (
            <button
              id="btn-lightbox-next"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev + 1) % images.length);
              }}
              style={{
                position: 'absolute',
                right: '1.5rem',
                background: 'rgba(0, 0, 0, 0.6)',
                border: '1px solid rgba(212, 175, 55, 0.4)',
                color: '#FFF',
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 1010
              }}
            >
              <ChevronRight size={28} />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { Compass, Heart, Sparkles, Flame } from 'lucide-react';
import { toBengaliNumerals } from '../services/geoService';

interface HeroProps {
  onExplorePandals: () => void;
  onOpenVoting: () => void;
  totalPandals: number;
  totalVotes: number;
}

export const Hero: React.FC<HeroProps> = ({
  onExplorePandals,
  onOpenVoting,
  totalPandals,
  totalVotes
}) => {
  return (
    <section className="hero-section">
      {/* Background festive image with cinematic gradient overlay */}
      <img
        src="/hero-banner.jpg"
        alt="Kolkata Durga Puja Festival Atmosphere"
        className="hero-backdrop-img"
        onError={(e) => {
          (e.target as HTMLImageElement).src =
            'https://images.unsplash.com/photo-1601614761001-9c8646b96c8a?auto=format&fit=crop&w=1800&q=80';
        }}
      />
      <div className="hero-vignette" />

      {/* Subtle festive atmospheric motifs */}
      <div
        style={{
          position: 'absolute',
          top: '15%',
          left: '5%',
          opacity: 0.15,
          fontSize: '4rem',
          pointerEvents: 'none',
          filter: 'drop-shadow(0 0 10px rgba(212, 175, 55, 0.4))'
        }}
      >
        🪔
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: '20%',
          right: '6%',
          opacity: 0.15,
          fontSize: '3.5rem',
          pointerEvents: 'none',
          filter: 'drop-shadow(0 0 10px rgba(212, 175, 55, 0.4))'
        }}
      >
        🥁
      </div>

      <div className="hero-content">
        {/* Pill Badge */}
        <div className="hero-pill-badge">
          <Sparkles size={16} color="#FFD54F" />
          <span>মহিমান্বিত শারদোৎসব ২০২৬ • ডিজিটাল প্যান্ডেল গাইড</span>
        </div>

        {/* Bengali Main Headline */}
        <h1 className="hero-title font-bengali-title">
          শারদীয়ার রঙে,<br />
          <span className="text-gold-gradient">প্যান্ডেলের টানে</span>
        </h1>

        {/* Supporting Tagline */}
        <p className="hero-subtitle">
          “ঘুরে দেখুন শহরের সেরা পুজো প্যান্ডেল, আবিষ্কার করুন তাদের গল্প, আর ভোট দিন আপনার পছন্দের পুজোকে।”
        </p>

        {/* Primary & Secondary CTA Buttons */}
        <div className="hero-cta-group">
          <button
            id="hero-btn-explore"
            className="btn-hero-primary"
            onClick={onExplorePandals}
          >
            <Compass size={22} />
            <span>🪔 প্যান্ডেল ঘুরে দেখুন</span>
          </button>

          <button
            id="hero-btn-vote"
            className="btn-hero-secondary"
            onClick={onOpenVoting}
          >
            <Heart size={20} fill="#FFF" />
            <span>❤️ আপনার পছন্দে ভোট দিন</span>
          </button>
        </div>

        {/* Live Real-Time Festival Statistics Bar */}
        <div className="hero-stats-bar">
          <div className="stat-box">
            <div className="stat-value">{toBengaliNumerals(totalPandals)}টি</div>
            <div className="stat-label">সেরা পুজো মণ্ডপ</div>
          </div>
          <div className="stat-box">
            <div className="stat-value">{toBengaliNumerals(totalVotes)}টি</div>
            <div className="stat-label">মোট সংগৃহীত ভোট</div>
          </div>
          <div className="stat-box">
            <div className="stat-value">৬টি</div>
            <div className="stat-label">সৃজনশীল পুজো বিভাগ</div>
          </div>
          <div className="stat-box">
            <div className="stat-value">১০০%</div>
            <div className="stat-label">খাঁটি বাঙালির উৎসব</div>
          </div>
        </div>
      </div>
    </section>
  );
};

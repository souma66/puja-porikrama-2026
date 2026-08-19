import React from 'react';
import { TabType } from '../types';
import { Heart, Sparkles, MapPin, Mail, Share2 } from 'lucide-react';

interface FooterProps {
  onSelectTab: (tab: TabType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab }) => {
  return (
    <footer className="main-footer">
      <div className="app-container">
        <div className="footer-grid">
          {/* Brand Info & Mission */}
          <div>
            <div
              className="brand-logo"
              style={{ marginBottom: '1rem', cursor: 'pointer' }}
              onClick={() => onSelectTab('home')}
            >
              <div className="brand-logo-icon">🪔</div>
              <div className="brand-titles">
                <div className="brand-name">
                  পুজো পরিক্রমা <span className="brand-year">২০২৬</span>
                </div>
                <span className="brand-tagline" style={{ color: '#FFE082' }}>
                  “শারদীয়ার রঙে, প্যান্ডেলের টানে”
                </span>
              </div>
            </div>

            <p
              style={{
                color: '#D3B8BF',
                fontSize: '0.95rem',
                lineHeight: '1.7',
                maxWidth: '380px',
                marginBottom: '1.25rem'
              }}
            >
              কলকাতার দুর্গাপুজোর অনন্য মহিমা, শিল্পকলা এবং ঐতিহ্যকে ডিজিটালি আবিষ্কার করুন। ঘুরে দেখুন সেরা মণ্ডপ এবং ভোট দিন আপনার পছন্দের পুজোকে।
            </p>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'rgba(212, 175, 55, 0.15)',
                border: '1px solid rgba(212, 175, 55, 0.4)',
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full)',
                color: '#FFE082',
                fontSize: '0.82rem'
              }}
            >
              <Sparkles size={14} />
              <span>শারদীয়ার প্রীতি, শুভেচ্ছা ও শুভকামনা</span>
            </div>
          </div>

          {/* Fast Navigation Links */}
          <div>
            <h4
              className="font-bengali-title"
              style={{
                color: '#FFF',
                fontSize: '1.25rem',
                marginBottom: '1rem',
                borderBottom: '2px solid var(--color-gold)',
                display: 'inline-block',
                paddingBottom: '0.25rem'
              }}
            >
              প্রয়োজনীয় লিঙ্ক
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <li>
                <a
                  onClick={() => onSelectTab('home')}
                  style={{ color: '#D3B8BF', textDecoration: 'none', cursor: 'pointer', transition: 'color 0.2s' }}
                >
                  🏠 হোম
                </a>
              </li>
              <li>
                <a
                  onClick={() => onSelectTab('pandals')}
                  style={{ color: '#D3B8BF', textDecoration: 'none', cursor: 'pointer', transition: 'color 0.2s' }}
                >
                  🪔 প্যান্ডেল
                </a>
              </li>
              <li>
                <a
                  onClick={() => onSelectTab('leaderboard')}
                  style={{ color: '#D3B8BF', textDecoration: 'none', cursor: 'pointer', transition: 'color 0.2s' }}
                >
                  🏆 সেরার তালিকা
                </a>
              </li>
              <li>
                <a
                  onClick={() => onSelectTab('my-votes')}
                  style={{ color: '#D3B8BF', textDecoration: 'none', cursor: 'pointer', transition: 'color 0.2s' }}
                >
                  ❤️ আমার ভোট
                </a>
              </li>
              <li>
                <a
                  onClick={() => onSelectTab('about')}
                  style={{ color: '#D3B8BF', textDecoration: 'none', cursor: 'pointer', transition: 'color 0.2s' }}
                >
                  ℹ️ আমাদের কথা
                </a>
              </li>
              <li>
                <a
                  onClick={() => onSelectTab('about')}
                  style={{ color: '#D3B8BF', textDecoration: 'none', cursor: 'pointer', transition: 'color 0.2s' }}
                >
                  📞 যোগাযোগ
                </a>
              </li>
            </ul>
          </div>

          {/* Zones & Contact */}
          <div>
            <h4
              className="font-bengali-title"
              style={{
                color: '#FFF',
                fontSize: '1.25rem',
                marginBottom: '1rem',
                borderBottom: '2px solid var(--color-gold)',
                display: 'inline-block',
                paddingBottom: '0.25rem'
              }}
            >
              অঞ্চলভিত্তিক পরিক্রমা
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
              {['উত্তর কলকাতা', 'দক্ষিণ কলকাতা', 'সল্টলেক ও নিউ টাউন', 'মধ্য কলকাতা', 'হাওড়া'].map((z, idx) => (
                <span
                  key={idx}
                  onClick={() => onSelectTab('pandals')}
                  style={{
                    background: 'rgba(255, 255, 255, 0.08)',
                    color: '#FFE082',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    padding: '0.25rem 0.65rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.82rem',
                    cursor: 'pointer'
                  }}
                >
                  {z}
                </span>
              ))}
            </div>

            <div style={{ color: '#D3B8BF', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Mail size={14} color="#D4AF37" />
                <span>contact@pujoparikrama2026.org</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <MapPin size={14} color="#D4AF37" />
                <span>কলকাতা, পশ্চিমবঙ্গ, ভারত</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div
          style={{
            marginTop: '3.5rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid rgba(212, 175, 55, 0.2)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            fontSize: '0.85rem',
            color: '#A8929A'
          }}
        >
          <div>
            © ২০২৬ <strong>পুজো পরিক্রমা</strong>। সর্বস্বত্ব সংরক্ষিত।
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span>বাঙালির প্রাণের উৎসবের জন্য নির্মিত</span>
            <Heart size={14} fill="#A81C28" color="#A81C28" />
          </div>
        </div>
      </div>
    </footer>
  );
};

import React, { useState } from 'react';
import { Pandal } from '../types';
import { X, Copy, Check, Share2, MessageCircle, Send } from 'lucide-react';

interface ShareModalProps {
  pandal: Pandal | null;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ pandal, onClose }) => {
  if (!pandal) return null;

  const [copied, setCopied] = useState(false);
  const shareUrl = typeof window !== 'undefined' ? `${window.location.origin}?pandal=${pandal.id}` : '';
  const shareText = `🪔 পুজো পরিক্রমা ২০২৬ এ ${pandal.name} (${pandal.area}) এর অপূর্ব মণ্ডপ দেখুন এবং আপনার পছন্দের পুজো হিসেবে ভোট দিন!`;

  const handleCopy = () => {
    navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsApp = () => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`;
    window.open(url, '_blank');
  };

  const handleFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank');
  };

  const handleNativeShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${pandal.name} | পুজো পরিক্রমা ২০২৬`,
        text: shareText,
        url: shareUrl
      }).catch(() => {});
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '480px', padding: '2rem' }}>
        <button className="modal-close-btn" onClick={onClose}>
          <X size={18} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={{ width: '60px', height: '60px', background: 'rgba(212, 175, 55, 0.15)', border: '2px solid var(--color-gold)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: 'var(--color-crimson)' }}>
            <Share2 size={28} />
          </div>
          <h3 className="font-bengali-title" style={{ fontSize: '1.6rem', color: 'var(--color-burgundy)', marginBottom: '0.25rem' }}>
            বন্ধুদের সঙ্গে ভাগ করুন
          </h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem' }}>
            {pandal.name} — {pandal.area}
          </p>
        </div>

        {/* Share buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <button
            id="share-btn-whatsapp"
            onClick={handleWhatsApp}
            style={{
              background: '#25D366',
              color: '#FFF',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              padding: '0.75rem',
              fontWeight: 700,
              fontSize: '0.95rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              cursor: 'pointer'
            }}
          >
            <MessageCircle size={18} />
            <span>WhatsApp</span>
          </button>

          <button
            id="share-btn-facebook"
            onClick={handleFacebook}
            style={{
              background: '#1877F2',
              color: '#FFF',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              padding: '0.75rem',
              fontWeight: 700,
              fontSize: '0.95rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              cursor: 'pointer'
            }}
          >
            <Send size={18} />
            <span>Facebook</span>
          </button>
        </div>

        {typeof navigator !== 'undefined' && 'share' in navigator && (
          <button
            id="share-btn-native"
            onClick={handleNativeShare}
            className="btn-card-details"
            style={{ width: '100%', marginBottom: '1.25rem', padding: '0.75rem', fontWeight: 700 }}
          >
            অন্যান্য অ্যাপে শেয়ার করুন 📱
          </button>
        )}

        {/* Copy link box */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            background: 'var(--color-cream-muted)',
            border: '1px solid var(--color-cream-border)',
            borderRadius: 'var(--radius-md)',
            padding: '0.4rem 0.6rem 0.4rem 1rem'
          }}
        >
          <input
            type="text"
            readOnly
            value={shareUrl}
            style={{
              width: '100%',
              background: 'transparent',
              border: 'none',
              fontSize: '0.85rem',
              color: 'var(--color-text-secondary)',
              outline: 'none'
            }}
          />
          <button
            id="share-btn-copy"
            onClick={handleCopy}
            style={{
              background: copied ? '#2E7D32' : 'var(--color-burgundy)',
              color: '#FFF',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              padding: '0.45rem 0.85rem',
              fontSize: '0.85rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              flexShrink: 0
            }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? 'কপি হয়েছে' : 'কপি'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

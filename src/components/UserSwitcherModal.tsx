import React, { useState } from 'react';
import { User } from '../types';
import { DEMO_USERS } from '../services/storageService';
import { X, UserCheck, Plus, Check } from 'lucide-react';

interface UserSwitcherModalProps {
  currentUser: User;
  onSelectUser: (user: User) => void;
  onClose: () => void;
}

export const UserSwitcherModal: React.FC<UserSwitcherModalProps> = ({
  currentUser,
  onSelectUser,
  onClose
}) => {
  const [customName, setCustomName] = useState('');
  const [usersList, setUsersList] = useState<User[]>(DEMO_USERS);

  const handleAddCustomUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    const newUser: User = {
      id: 'custom_' + Date.now(),
      name: customName.trim(),
      email: `${customName.toLowerCase().replace(/\s+/g, '')}@pujo2026.org`,
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(customName)}`,
      role: 'user'
    };

    const updated = [...usersList, newUser];
    setUsersList(updated);
    onSelectUser(newUser);
    setCustomName('');
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '520px', padding: '2rem' }}>
        <button className="modal-close-btn" onClick={onClose}>
          <X size={18} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <h3 className="font-bengali-title" style={{ fontSize: '1.6rem', color: 'var(--color-burgundy)', marginBottom: '0.25rem' }}>
            ভোটার প্রোফাইল পরিবর্তন
          </h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            ভিন্ন ভিন্ন ব্যবহারকারীর ভোটার আইডি বেছে নিয়ে একক ভোট ব্যবস্থা যাচাই করুন
          </p>
        </div>

        {/* Existing Users List */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.75rem', marginBottom: '2rem' }}>
          {usersList.map((user) => {
            const isActive = currentUser.id === user.id;
            return (
              <div
                key={user.id}
                onClick={() => {
                  onSelectUser(user);
                  onClose();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: isActive ? 'linear-gradient(135deg, rgba(74, 14, 23, 0.08), rgba(212, 175, 55, 0.15))' : '#FFF',
                  border: isActive ? '2px solid var(--color-gold)' : '1px solid var(--color-cream-border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '0.85rem 1rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <img
                    src={user.avatar}
                    alt={user.name}
                    style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover', border: '1.5px solid var(--color-gold)' }}
                  />
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-bengali-title)', fontSize: '1.05rem', color: 'var(--color-burgundy)' }}>
                      {user.name}
                    </h4>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                      {user.email}
                    </span>
                  </div>
                </div>

                {isActive && (
                  <div style={{ background: 'var(--color-burgundy)', color: '#FFF', width: '26px', height: '26px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Check size={16} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Create new custom voter */}
        <div style={{ borderTop: '1px dashed var(--color-cream-border)', paddingTop: '1.5rem' }}>
          <span style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', color: 'var(--color-burgundy)', marginBottom: '0.5rem' }}>
            + নতুন ভোটার প্রোফাইল যোগ করুন:
          </span>
          <form onSubmit={handleAddCustomUser} style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="text"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder="আপনার নাম লিখুন..."
              style={{
                flex: 1,
                padding: '0.65rem 0.9rem',
                borderRadius: 'var(--radius-md)',
                border: '1.5px solid var(--color-cream-border)',
                fontFamily: 'var(--font-bengali-ui)',
                fontSize: '0.95rem',
                outline: 'none'
              }}
            />
            <button
              type="submit"
              className="btn-card-vote"
              style={{ padding: '0.65rem 1.25rem', whiteSpace: 'nowrap' }}
            >
              <Plus size={16} />
              <span>যোগ করুন</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

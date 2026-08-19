import React, { useState } from 'react';
import { User, AdminTab, Pandal } from '../../types';
import { AdminDashboard } from './AdminDashboard';
import { AdminPandalsList } from './AdminPandalsList';
import { AdminPandalForm } from './AdminPandalForm';
import { AdminVotesList } from './AdminVotesList';
import { AdminUsersList } from './AdminUsersList';
import {
  LayoutDashboard,
  Compass,
  PlusCircle,
  Trophy,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

interface AdminLayoutProps {
  currentAdminUser: User;
  currentAdminTab: AdminTab;
  editingPandal: Pandal | null;
  onSelectAdminTab: (tab: AdminTab) => void;
  onEditPandal: (pandal: Pandal) => void;
  onViewPublicPandal: (pandal: Pandal) => void;
  onNavigateHome: () => void;
  onLogout: () => void;
  onShowToast: (msg: string, type: 'success' | 'warning' | 'info') => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  currentAdminUser,
  currentAdminTab,
  editingPandal,
  onSelectAdminTab,
  onEditPandal,
  onViewPublicPandal,
  onNavigateHome,
  onLogout,
  onShowToast
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard' as AdminTab, label: 'ড্যাশবোর্ড', icon: LayoutDashboard },
    { id: 'pandals' as AdminTab, label: 'প্যান্ডেলসমূহ', icon: Compass },
    { id: 'new-pandal' as AdminTab, label: 'নতুন প্যান্ডেল', icon: PlusCircle },
    { id: 'votes' as AdminTab, label: 'ভোটের তালিকা', icon: Trophy },
    { id: 'users' as AdminTab, label: 'ব্যবহারকারী', icon: Users }
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#FAF6F0' }}>
      {/* Admin Top Header */}
      <header
        style={{
          background: '#2A060C',
          borderBottom: '2px solid var(--color-gold)',
          padding: '0.85rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 100
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* Mobile menu hamburger toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'none',
              border: 'none',
              color: '#FFE082',
              cursor: 'pointer'
            }}
            className="md:hidden"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div
            onClick={() => onSelectAdminTab('dashboard')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', cursor: 'pointer' }}
          >
            <div style={{ fontSize: '1.5rem' }}>🪔</div>
            <div>
              <div style={{ color: '#FFF', fontWeight: 800, fontSize: '1.15rem', fontFamily: 'var(--font-bengali-title)', lineHeight: '1.1' }}>
                পুজো পরিক্রমা ২০২৬ <span style={{ color: 'var(--color-gold-light)', fontSize: '0.78rem', background: 'rgba(212,175,55,0.2)', padding: '2px 6px', borderRadius: '4px' }}>ADMIN</span>
              </div>
              <span style={{ color: '#F4E29F', fontSize: '0.75rem' }}>প্রশাসনিক নিয়ন্ত্রণ কেন্দ্র</span>
            </div>
          </div>
        </div>

        {/* Top Right Admin Profile & View Public Site CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <button
            id="btn-admin-view-public"
            onClick={onNavigateHome}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(212,175,55,0.4)',
              color: '#FFE082',
              padding: '0.4rem 0.85rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.82rem',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            <ExternalLink size={14} />
            <span className="hidden sm:inline">মূল ওয়েবসাইট</span>
          </button>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'rgba(255,255,255,0.15)',
              padding: '0.3rem 0.75rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--color-gold)'
            }}
          >
            <img
              src={currentAdminUser.avatar}
              alt={currentAdminUser.name}
              style={{ width: '26px', height: '26px', borderRadius: '50%', border: '1px solid #FFE082' }}
            />
            <span style={{ color: '#FFF', fontSize: '0.85rem', fontWeight: 700 }}>
              {currentAdminUser.name.split(' ')[0]}
            </span>
          </div>
        </div>
      </header>

      {/* Main Admin Body with Sidebar */}
      <div style={{ display: 'flex', flex: 1 }}>
        {/* Sidebar Desktop */}
        <aside
          style={{
            width: '240px',
            background: '#FFF',
            borderRight: '1.5px solid var(--color-cream-border)',
            padding: '1.75rem 1rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            flexShrink: 0
          }}
          className="hidden md:flex"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <div style={{ padding: '0.25rem 0.75rem 0.75rem', fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              মূল মেনু
            </div>

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentAdminTab === item.id || (item.id === 'pandals' && currentAdminTab === 'edit-pandal');
              return (
                <button
                  key={item.id}
                  id={`admin-nav-${item.id}`}
                  onClick={() => onSelectAdminTab(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    padding: '0.7rem 0.85rem',
                    borderRadius: 'var(--radius-md)',
                    background: isActive ? 'var(--color-burgundy)' : 'transparent',
                    color: isActive ? '#FFF' : 'var(--color-text-primary)',
                    border: 'none',
                    fontFamily: 'var(--font-bengali-ui)',
                    fontSize: '0.92rem',
                    fontWeight: isActive ? 700 : 600,
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.2s'
                  }}
                >
                  <Icon size={18} color={isActive ? 'var(--color-gold-light)' : 'var(--color-crimson)'} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Bottom Actions */}
          <div style={{ borderTop: '1px solid var(--color-cream-border)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <button
              onClick={onNavigateHome}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '0.65rem 0.85rem',
                borderRadius: 'var(--radius-md)',
                background: 'none',
                color: 'var(--color-burgundy)',
                border: 'none',
                fontSize: '0.88rem',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              <ExternalLink size={16} />
              <span>পাবলিক ওয়েবসাইট</span>
            </button>

            <button
              id="btn-admin-logout"
              onClick={onLogout}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '0.65rem 0.85rem',
                borderRadius: 'var(--radius-md)',
                background: '#FFEBEE',
                color: '#C62828',
                border: 'none',
                fontSize: '0.88rem',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              <LogOut size={16} />
              <span>লগ আউট</span>
            </button>
          </div>
        </aside>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              top: '60px',
              background: 'rgba(0,0,0,0.5)',
              zIndex: 99
            }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div
              style={{
                width: '260px',
                height: '100%',
                background: '#FFF',
                padding: '1.5rem 1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                boxShadow: 'var(--shadow-xl)'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentAdminTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onSelectAdminTab(item.id);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      background: isActive ? 'var(--color-burgundy)' : 'transparent',
                      color: isActive ? '#FFF' : 'var(--color-text-primary)',
                      border: 'none',
                      fontSize: '0.95rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <Icon size={18} color={isActive ? '#FFE082' : 'var(--color-crimson)'} />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              <div style={{ marginTop: 'auto', borderTop: '1px solid var(--color-cream-border)', paddingTop: '1rem' }}>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onLogout();
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    background: '#FFEBEE',
                    color: '#C62828',
                    border: 'none',
                    width: '100%',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  <LogOut size={16} />
                  <span>লগ আউট</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Content Area */}
        <main style={{ flex: 1, padding: '2rem 1.75rem', overflowY: 'auto' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            {currentAdminTab === 'dashboard' && (
              <AdminDashboard
                onSelectAdminTab={onSelectAdminTab}
                onEditPandal={onEditPandal}
                onViewPublicPandal={onViewPublicPandal}
              />
            )}

            {currentAdminTab === 'pandals' && (
              <AdminPandalsList
                currentAdminId={currentAdminUser.id}
                onSelectAdminTab={onSelectAdminTab}
                onEditPandal={onEditPandal}
                onViewPublicPandal={onViewPublicPandal}
                onShowToast={onShowToast}
              />
            )}

            {currentAdminTab === 'new-pandal' && (
              <AdminPandalForm
                currentAdminId={currentAdminUser.id}
                initialPandal={null}
                onSaveSuccess={(msg) => {
                  onShowToast(msg, 'success');
                  onSelectAdminTab('pandals');
                }}
                onCancel={() => onSelectAdminTab('pandals')}
              />
            )}

            {currentAdminTab === 'edit-pandal' && (
              <AdminPandalForm
                currentAdminId={currentAdminUser.id}
                initialPandal={editingPandal}
                onSaveSuccess={(msg) => {
                  onShowToast(msg, 'success');
                  onSelectAdminTab('pandals');
                }}
                onCancel={() => onSelectAdminTab('pandals')}
              />
            )}

            {currentAdminTab === 'votes' && <AdminVotesList />}

            {currentAdminTab === 'users' && <AdminUsersList />}
          </div>
        </main>
      </div>
    </div>
  );
};

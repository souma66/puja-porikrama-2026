import React from 'react';
import { TabType } from '../types';
import { Home, Compass, Award, Heart, Info } from 'lucide-react';

interface MobileBottomNavProps {
  currentTab: TabType;
  onSelectTab: (tab: TabType) => void;
  onOpenQuickVoteModal: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentTab,
  onSelectTab,
  onOpenQuickVoteModal
}) => {
  return (
    <nav className="mobile-bottom-nav">
      <button
        id="mobile-nav-home"
        className={`mobile-nav-item ${currentTab === 'home' ? 'active' : ''}`}
        onClick={() => onSelectTab('home')}
      >
        <Home size={20} className="mobile-nav-icon" />
        <span>হোম</span>
      </button>

      <button
        id="mobile-nav-pandals"
        className={`mobile-nav-item ${currentTab === 'pandals' ? 'active' : ''}`}
        onClick={() => onSelectTab('pandals')}
      >
        <Compass size={20} className="mobile-nav-icon" />
        <span>প্যান্ডেল</span>
      </button>

      {/* Floating Center Voting Button */}
      <div className="mobile-nav-vote-center">
        <button
          id="mobile-nav-vote-center-btn"
          className="vote-circle-btn"
          onClick={onOpenQuickVoteModal}
          title="ভোট দিন"
          aria-label="Vote for pandal"
        >
          ❤️
        </button>
      </div>

      <button
        id="mobile-nav-leaderboard"
        className={`mobile-nav-item ${currentTab === 'leaderboard' ? 'active' : ''}`}
        onClick={() => onSelectTab('leaderboard')}
      >
        <Award size={20} className="mobile-nav-icon" />
        <span>সেরা</span>
      </button>

      <button
        id="mobile-nav-myvotes"
        className={`mobile-nav-item ${currentTab === 'my-votes' ? 'active' : ''}`}
        onClick={() => onSelectTab('my-votes')}
      >
        <Heart size={20} className="mobile-nav-icon" />
        <span>আমার ভোট</span>
      </button>
    </nav>
  );
};

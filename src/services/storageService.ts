import { Pandal, User, VoteRecord } from '../types';
import { databaseService } from './databaseService';
import { authService } from './authService';

export const DEMO_USERS: User[] = [
  {
    id: 'user_1',
    name: 'অনির্বাণ মুখোপাধ্যায়',
    email: 'anirban@kolkatapujo.in',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=Anirban&backgroundColor=b6e3f4',
    role: 'user'
  },
  {
    id: 'user_2',
    name: 'পৌলমী সেনগুপ্ত',
    email: 'poulomi.s@gmail.com',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=Poulomi&backgroundColor=ffdfbf',
    role: 'user'
  },
  {
    id: 'user_3',
    name: 'সৌরভ চ্যাটার্জি',
    email: 'sourav.c@festivals.in',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=Sourav&backgroundColor=d1d4f9',
    role: 'user'
  }
];

export const storageService = {
  getPandals(): Pandal[] {
    try {
      const data = localStorage.getItem('pujo_2026_db_pandals_v1');
      if (data) return JSON.parse(data);
    } catch {}
    return [];
  },

  async getPandalsAsync(): Promise<Pandal[]> {
    return await databaseService.getPandals();
  },

  getVotes(): VoteRecord[] {
    try {
      const data = localStorage.getItem('pujo_2026_db_votes_v1');
      if (data) return JSON.parse(data);
    } catch {}
    return [];
  },

  async getVotesAsync(): Promise<VoteRecord[]> {
    const user = authService.getCurrentUser();
    if (!user) return [];
    const items = await databaseService.getUserVotes(user.id);
    return items.map((i) => ({
      id: 'vote_' + i.pandal.id,
      userId: user.id,
      pandalId: i.pandal.id,
      createdAt: i.voteDate
    }));
  },

  getCurrentUser(): User | null {
    return authService.getCurrentUser();
  },

  setCurrentUser(user: User | null): void {
    authService.setCurrentUser(user);
  },

  hasUserVoted(userId: string, pandalId: string): boolean {
    const votes = this.getVotes();
    return votes.some((v) => v.userId === userId && v.pandalId === pandalId);
  },

  async hasUserVotedAsync(userId: string, pandalId: string): Promise<boolean> {
    return await databaseService.hasUserVoted(userId, pandalId);
  },

  getUserVotes(userId: string): { pandal: Pandal; voteDate: string }[] {
    const votes = this.getVotes().filter((v) => v.userId === userId);
    const pandals = this.getPandals();
    
    return votes
      .map((v) => {
        const pandal = pandals.find((p) => p.id === v.pandalId);
        if (!pandal) return null;
        return {
          pandal,
          voteDate: v.createdAt
        };
      })
      .filter(Boolean) as { pandal: Pandal; voteDate: string }[];
  },

  async getUserVotesAsync(userId: string): Promise<{ pandal: Pandal; voteDate: string }[]> {
    return await databaseService.getUserVotes(userId);
  },

  castVote(userId: string, pandalId: string): { success: boolean; message: string; updatedVoteCount?: number } {
    // Synchronous immediate check
    const votes = this.getVotes();
    if (votes.some((v) => v.userId === userId && v.pandalId === pandalId)) {
      return {
        success: false,
        message: '❤️ আপনি ইতিমধ্যেই এই পুজোকে ভোট দিয়েছেন।'
      };
    }

    const pandals = this.getPandals();
    const target = pandals.find((p) => p.id === pandalId);
    if (!target) {
      return { success: false, message: 'দুঃখিত, এই প্যান্ডেলটি খুঁজে পাওয়া যায়নি।' };
    }

    // Insert vote record
    const newVote: VoteRecord = {
      id: 'vote_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      userId,
      pandalId,
      createdAt: new Date().toISOString()
    };
    votes.push(newVote);
    localStorage.setItem('pujo_2026_db_votes_v1', JSON.stringify(votes));

    // Update pandal count
    target.voteCount = (target.voteCount || 0) + 1;
    localStorage.setItem('pujo_2026_db_pandals_v1', JSON.stringify(pandals));

    // Also trigger async backend sync
    databaseService.castVote(userId, pandalId);

    return {
      success: true,
      message: '🎉 আপনার ভোটটি পৌঁছে গেছে!',
      updatedVoteCount: target.voteCount
    };
  },

  async castVoteAsync(userId: string, pandalId: string): Promise<{ success: boolean; message: string; updatedVoteCount?: number }> {
    return await databaseService.castVote(userId, pandalId);
  }
};

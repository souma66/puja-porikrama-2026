import { User, StoredUserAccount } from '../types';

const AUTH_ACCOUNTS_KEY = 'pujo_2026_auth_accounts_v2';
const CURRENT_SESSION_KEY = 'pujo_2026_active_session_v2';

// Cryptographic SHA-256 password hashing with salt (No plaintext passwords stored)
export async function hashPassword(password: string): Promise<string> {
  const salt = 'pujo_2026_sharodiya_secure_salt_#@!';
  const encoder = new TextEncoder();
  const data = encoder.encode(password + salt);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Initial demo & verified admin accounts
const SEED_USERS = [
  {
    id: 'user_admin',
    name: 'প্রধান প্রশাসক (Admin)',
    email: 'admin@kolkatapujo.in',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=AdminBoss&backgroundColor=ffd5dc',
    role: 'admin' as const,
    createdAt: '2026-07-01T00:00:00.000Z',
    initialPass: 'adminpujo2026'
  },
  {
    id: 'user_1',
    name: 'অনির্বাণ মুখোপাধ্যায়',
    email: 'anirban@kolkatapujo.in',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=Anirban&backgroundColor=b6e3f4',
    role: 'user' as const,
    createdAt: '2026-08-01T10:00:00.000Z',
    initialPass: 'pujo2026'
  },
  {
    id: 'user_2',
    name: 'পৌলমী সেনগুপ্ত',
    email: 'poulomi.s@gmail.com',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=Poulomi&backgroundColor=ffdfbf',
    role: 'user' as const,
    createdAt: '2026-08-05T12:30:00.000Z',
    initialPass: 'pujo2026'
  },
  {
    id: 'user_3',
    name: 'সৌরভ চ্যাটার্জি',
    email: 'sourav.c@festivals.in',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=Sourav&backgroundColor=d1d4f9',
    role: 'user' as const,
    createdAt: '2026-08-10T15:45:00.000Z',
    initialPass: 'pujo2026'
  }
];

export const authService = {
  // Initialize and seed default accounts including Super Admin
  async init(): Promise<void> {
    try {
      const existing = localStorage.getItem(AUTH_ACCOUNTS_KEY);
      if (!existing) {
        const seeded: StoredUserAccount[] = [];
        for (const u of SEED_USERS) {
          const passHash = await hashPassword(u.initialPass);
          seeded.push({
            id: u.id,
            name: u.name,
            email: u.email,
            avatar: u.avatar,
            role: u.role,
            createdAt: u.createdAt,
            passwordHash: passHash
          });
        }
        localStorage.setItem(AUTH_ACCOUNTS_KEY, JSON.stringify(seeded));
      } else {
        // Ensure admin user exists in store
        const accounts: StoredUserAccount[] = JSON.parse(existing);
        const adminExists = accounts.some((a) => a.role === 'admin' || a.email === 'admin@kolkatapujo.in');
        if (!adminExists) {
          const adminSeed = SEED_USERS[0];
          const passHash = await hashPassword(adminSeed.initialPass);
          accounts.unshift({
            id: adminSeed.id,
            name: adminSeed.name,
            email: adminSeed.email,
            avatar: adminSeed.avatar,
            role: adminSeed.role,
            createdAt: adminSeed.createdAt,
            passwordHash: passHash
          });
          localStorage.setItem(AUTH_ACCOUNTS_KEY, JSON.stringify(accounts));
        }
      }
    } catch (e) {
      console.error('Error initializing auth store', e);
    }
  },

  getStoredAccounts(): StoredUserAccount[] {
    try {
      const data = localStorage.getItem(AUTH_ACCOUNTS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveStoredAccounts(accounts: StoredUserAccount[]): void {
    try {
      localStorage.setItem(AUTH_ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch (e) {
      console.error('Error saving accounts', e);
    }
  },

  // Get current logged-in user or null if guest
  getCurrentUser(): User | null {
    try {
      const session = localStorage.getItem(CURRENT_SESSION_KEY);
      if (!session) return null;
      return JSON.parse(session);
    } catch {
      return null;
    }
  },

  setCurrentUser(user: User | null): void {
    try {
      if (user) {
        localStorage.setItem(CURRENT_SESSION_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(CURRENT_SESSION_KEY);
      }
    } catch (e) {
      console.error('Error updating current session', e);
    }
  },

  // Strict check if given user has admin role
  isAdmin(user: User | null): boolean {
    if (!user) return false;
    return user.role === 'admin';
  },

  // Get all users (Safe for Admin user management table)
  getAllUsers(): User[] {
    const accounts = this.getStoredAccounts();
    return accounts.map((a) => ({
      id: a.id,
      name: a.name,
      email: a.email,
      avatar: a.avatar,
      role: a.role,
      createdAt: a.createdAt
    }));
  },

  // Login handler with password hash check
  async login(email: string, pass: string): Promise<{ success: boolean; message: string; user?: User }> {
    await this.init();
    const cleanEmail = email.trim().toLowerCase();
    const accounts = this.getStoredAccounts();
    const target = accounts.find((a) => a.email.toLowerCase() === cleanEmail);

    if (!target) {
      return {
        success: false,
        message: 'এই ইমেইল দিয়ে কোনো অ্যাকাউন্ট খুঁজে পাওয়া যায়নি। অনুগ্রহ করে সঠিক ইমেইল দিন বা নতুন অ্যাকাউন্ট খুলুন।'
      };
    }

    const hashedInput = await hashPassword(pass);
    if (target.passwordHash !== hashedInput) {
      return {
        success: false,
        message: 'ভুল পাসওয়ার্ড! অনুগ্রহ করে সঠিক পাসওয়ার্ড দিন।'
      };
    }

    // Strip sensitive fields
    const userSession: User = {
      id: target.id,
      name: target.name,
      email: target.email,
      avatar: target.avatar,
      role: target.role,
      createdAt: target.createdAt
    };

    this.setCurrentUser(userSession);
    return {
      success: true,
      message: `স্বাগতম, ${target.name}! আপনি সফলভাবে লগ ইন করেছেন।`,
      user: userSession
    };
  },

  // Signup handler
  async signup(
    name: string,
    email: string,
    pass: string,
    confirmPass: string
  ): Promise<{ success: boolean; message: string; user?: User }> {
    await this.init();
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    // Validation
    if (!cleanName) {
      return { success: false, message: 'অনুগ্রহ করে আপনার পুরো নাম লিখুন।' };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return { success: false, message: 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা দিন।' };
    }

    if (!pass || pass.length < 6) {
      return { success: false, message: 'পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।' };
    }

    if (pass !== confirmPass) {
      return { success: false, message: 'পাসওয়ার্ড এবং কনফার্ম পাসওয়ার্ড মিলছে না!' };
    }

    const accounts = this.getStoredAccounts();
    const exists = accounts.some((a) => a.email.toLowerCase() === cleanEmail);
    if (exists) {
      return { success: false, message: 'এই ইমেইল দিয়ে ইতিমধ্যেই একটি অ্যাকাউন্ট তৈরি করা আছে। অনুগ্রহ করে লগ ইন করুন।' };
    }

    // Generate Avatar & Hash
    const passHash = await hashPassword(pass);
    const seed = encodeURIComponent(cleanName.replace(/\s+/g, '_'));
    const newUserAccount: StoredUserAccount = {
      id: 'user_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
      name: cleanName,
      email: cleanEmail,
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${seed}&backgroundColor=ffd5dc`,
      role: 'user',
      createdAt: new Date().toISOString(),
      passwordHash: passHash
    };

    accounts.push(newUserAccount);
    this.saveStoredAccounts(accounts);

    const userSession: User = {
      id: newUserAccount.id,
      name: newUserAccount.name,
      email: newUserAccount.email,
      avatar: newUserAccount.avatar,
      role: newUserAccount.role,
      createdAt: newUserAccount.createdAt
    };

    this.setCurrentUser(userSession);
    return {
      success: true,
      message: `অভিনন্দন ${cleanName}! আপনার অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে।`,
      user: userSession
    };
  },

  // Logout handler
  logout(): void {
    this.setCurrentUser(null);
  }
};

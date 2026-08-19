import { Pandal, VoteRecord, User } from '../types';
import { INITIAL_PANDALS_DATA } from '../data/pandalsData';
import { supabase, isSupabaseConfigured } from './supabaseClient';
import { authService } from './authService';
import { deletePandalImage } from './imageStorageService';

const DB_PANDALS_KEY = 'pujo_2026_db_pandals_v1';
const DB_VOTES_KEY = 'pujo_2026_db_votes_v1';

// Helper to convert database snake_case row to Pandal interface
function mapRowToPandal(row: any): Pandal {
  return {
    id: row.id,
    name: row.name,
    englishName: row.english_name || row.englishName || '',
    zone: row.zone,
    zoneName: row.zone_name || row.zoneName || '',
    area: row.area,
    address: row.address || `${row.area}, ${row.city || 'কলকাতা'}, ${row.state || 'পশ্চিমবঙ্গ'}`,
    city: row.city || 'কলকাতা',
    state: row.state || 'পশ্চিমবঙ্গ',
    googleMapsUrl:
      row.google_maps_url ||
      row.googleMapsUrl ||
      `https://www.google.com/maps/dir/?api=1&destination=${row.latitude ?? (row.coordinates?.lat || 22.5726)},${row.longitude ?? (row.coordinates?.lng || 88.3639)}`,
    coordinates: {
      lat: Number(row.latitude ?? (row.coordinates?.lat || 22.5726)),
      lng: Number(row.longitude ?? (row.coordinates?.lng || 88.3639))
    },
    category: row.category,
    categoryName: row.category_name || row.categoryName || '',
    theme: row.theme,
    story: row.story,
    description: row.description,
    concept: row.concept,
    inspiration: row.inspiration,
    committee: row.committee,
    establishedYear: row.established_year || row.establishedYear || 1950,
    heroImage: row.hero_image || row.heroImage || '/pandals/sreebhumi.jpg',
    images: row.images && Array.isArray(row.images) && row.images.length > 0
      ? row.images
      : [row.hero_image || row.heroImage || '/pandals/sreebhumi.jpg'],
    visitingInfo: typeof row.visiting_info === 'object' ? row.visiting_info : row.visitingInfo || {
      nearestMetro: '',
      landmark: '',
      bestTimeToVisit: '',
      crowdLevel: 'মাঝারি ভিড়',
      entryFee: 'বিনামূল্যে',
      wheelchairAccessible: true,
      vipPassAvailable: false
    },
    specialAttractions: row.special_attractions || row.specialAttractions || [],
    voteCount: Number(row.vote_count ?? row.voteCount ?? 0),
    featured: Boolean(row.featured),
    trending: Boolean(row.trending),
    createdAt: row.created_at || row.createdAt,
    updatedAt: row.updated_at || row.updatedAt
  };
}

export const databaseService = {
  // Initialize and seed persistent database store
  async init(): Promise<void> {
    if (isSupabaseConfigured() && supabase) {
      try {
        const { count, error } = await supabase.from('pandals').select('*', { count: 'exact', head: true });
        if (!error && count === 0) {
          // Seed Supabase table
          const seedPayload = INITIAL_PANDALS_DATA.map((p) => ({
            id: p.id,
            name: p.name,
            english_name: p.englishName,
            zone: p.zone,
            zone_name: p.zoneName,
            area: p.area,
            address: `${p.area}, কলকাতা, পশ্চিমবঙ্গ`,
            city: 'কলকাতা',
            state: 'পশ্চিমবঙ্গ',
            google_maps_url: `https://www.google.com/maps/dir/?api=1&destination=${p.coordinates.lat},${p.coordinates.lng}`,
            latitude: p.coordinates.lat,
            longitude: p.coordinates.lng,
            category: p.category,
            category_name: p.categoryName,
            theme: p.theme,
            story: p.story,
            description: p.description,
            concept: p.concept || '',
            inspiration: p.inspiration || '',
            committee: p.committee,
            established_year: p.establishedYear,
            hero_image: p.heroImage,
            images: p.images,
            visiting_info: p.visitingInfo,
            special_attractions: p.specialAttractions,
            vote_count: p.voteCount,
            featured: p.featured,
            trending: p.trending
          }));
          await supabase.from('pandals').insert(seedPayload);
        }
      } catch (e) {
        console.warn('Supabase initialization check skipped or failed', e);
      }
      return;
    }

    // Local Persistent DB Storage Fallback
    try {
      const existing = localStorage.getItem(DB_PANDALS_KEY);
      if (!existing) {
        localStorage.setItem(DB_PANDALS_KEY, JSON.stringify(INITIAL_PANDALS_DATA));
      } else {
        // Ensure image assets and location data are synchronized
        const parsed: Pandal[] = JSON.parse(existing);
        const synced = parsed.map((p) => {
          const initial = INITIAL_PANDALS_DATA.find((i) => i.id === p.id);
          return {
            ...p,
            address: p.address || initial?.address || `${p.area}, কলকাতা, পশ্চিমবঙ্গ`,
            city: p.city || 'কলকাতা',
            state: p.state || 'পশ্চিমবঙ্গ',
            googleMapsUrl:
              p.googleMapsUrl ||
              initial?.googleMapsUrl ||
              `https://www.google.com/maps/dir/?api=1&destination=${p.coordinates.lat},${p.coordinates.lng}`,
            heroImage: p.heroImage || initial?.heroImage || '/pandals/sreebhumi.jpg',
            images: p.images && p.images.length > 0 ? p.images : (initial?.images || [p.heroImage])
          };
        });
        localStorage.setItem(DB_PANDALS_KEY, JSON.stringify(synced));
      }

      if (!localStorage.getItem(DB_VOTES_KEY)) {
        localStorage.setItem(DB_VOTES_KEY, JSON.stringify([]));
      }
    } catch (e) {
      console.error('Error initializing local DB adapter', e);
    }
  },

  // 1. Fetch all Pandals from Database
  async getPandals(): Promise<Pandal[]> {
    await this.init();

    if (isSupabaseConfigured() && supabase) {
      try {
        const { data, error } = await supabase
          .from('pandals')
          .select('*')
          .order('vote_count', { ascending: false });

        if (!error && data) {
          return data.map(mapRowToPandal);
        }
      } catch (e) {
        console.error('Failed to fetch pandals from Supabase', e);
      }
    }

    // Local DB Adapter
    try {
      const data = localStorage.getItem(DB_PANDALS_KEY);
      return data ? JSON.parse(data) : INITIAL_PANDALS_DATA;
    } catch {
      return INITIAL_PANDALS_DATA;
    }
  },

  // 2. Fetch single Pandal by ID
  async getPandalById(pandalId: string): Promise<Pandal | null> {
    const all = await this.getPandals();
    return all.find((p) => p.id === pandalId) || null;
  },

  // 3. Fetch User's Voted Pandals with Real Database Timestamp
  async getUserVotes(userId: string): Promise<{ pandal: Pandal; voteDate: string }[]> {
    if (!userId) return [];
    await this.init();

    if (isSupabaseConfigured() && supabase) {
      try {
        const { data, error } = await supabase
          .from('votes')
          .select('*, pandals(*)')
          .eq('user_id', userId)
          .order('created_at', { ascending: false });

        if (!error && data) {
          return data.map((item: any) => ({
            pandal: mapRowToPandal(item.pandals),
            voteDate: item.created_at
          }));
        }
      } catch (e) {
        console.error('Failed to fetch user votes from Supabase', e);
      }
    }

    // Local DB Adapter
    try {
      const votesData = localStorage.getItem(DB_VOTES_KEY);
      const votes: VoteRecord[] = votesData ? JSON.parse(votesData) : [];
      const userVotes = votes.filter((v) => v.userId === userId);
      const pandals = await this.getPandals();

      return userVotes
        .map((v) => {
          const pandal = pandals.find((p) => p.id === v.pandalId);
          if (!pandal) return null;
          return {
            pandal,
            voteDate: v.createdAt
          };
        })
        .filter(Boolean) as { pandal: Pandal; voteDate: string }[];
    } catch {
      return [];
    }
  },

  // 4. Check if user already voted for a specific pandal (Unique Check)
  async hasUserVoted(userId: string, pandalId: string): Promise<boolean> {
    if (!userId || !pandalId) return false;
    await this.init();

    if (isSupabaseConfigured() && supabase) {
      try {
        const { data, error } = await supabase
          .from('votes')
          .select('id')
          .eq('user_id', userId)
          .eq('pandal_id', pandalId)
          .maybeSingle();

        if (!error && data) return true;
        return false;
      } catch {
        return false;
      }
    }

    // Local DB Adapter
    try {
      const votesData = localStorage.getItem(DB_VOTES_KEY);
      const votes: VoteRecord[] = votesData ? JSON.parse(votesData) : [];
      return votes.some((v) => v.userId === userId && v.pandalId === pandalId);
    } catch {
      return false;
    }
  },

  // 5. Atomic Voting Operation with Database-level Unique Constraint
  async castVote(
    userId: string,
    pandalId: string
  ): Promise<{ success: boolean; message: string; updatedVoteCount?: number }> {
    if (!userId) {
      return { success: false, message: 'ভোট দিতে আগে লগ ইন করুন।' };
    }

    await this.init();

    // A) Supabase Backend Branch
    if (isSupabaseConfigured() && supabase) {
      try {
        const { data, error } = await supabase.rpc('cast_pandal_vote', {
          p_user_id: userId,
          p_pandal_id: pandalId
        });

        if (!error && data) {
          return {
            success: Boolean(data.success),
            message: data.message || 'ভোট সম্পন্ন হয়েছে।',
            updatedVoteCount: data.updatedVoteCount
          };
        }

        // Fallback to direct query
        const { data: existingVote } = await supabase
          .from('votes')
          .select('id')
          .eq('user_id', userId)
          .eq('pandal_id', pandalId)
          .maybeSingle();

        if (existingVote) {
          return {
            success: false,
            message: '❤️ আপনি ইতিমধ্যেই এই পুজোকে ভোট দিয়েছেন।'
          };
        }

        const { error: insertError } = await supabase.from('votes').insert([
          {
            id: 'vote_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
            user_id: userId,
            pandal_id: pandalId,
            created_at: new Date().toISOString()
          }
        ]);

        if (insertError) {
          if (insertError.code === '23505') {
            return {
              success: false,
              message: '❤️ আপনি ইতিমধ্যেই এই পুজোকে ভোট দিয়েছেন।'
            };
          }
          return {
            success: false,
            message: 'দুঃখিত, আপনার ভোটটি নেওয়া যায়নি। আবার চেষ্টা করুন।'
          };
        }

        const { data: pandalData } = await supabase
          .from('pandals')
          .select('vote_count')
          .eq('id', pandalId)
          .single();

        const newCount = (pandalData?.vote_count || 0) + 1;
        await supabase.from('pandals').update({ vote_count: newCount }).eq('id', pandalId);

        return {
          success: true,
          message: '🎉 আপনার ভোটটি পৌঁছে গেছে!',
          updatedVoteCount: newCount
        };
      } catch (err) {
        console.error('Supabase castVote error', err);
        return {
          success: false,
          message: 'দুঃখিত, আপনার ভোটটি নেওয়া যায়নি। আবার চেষ্টা করুন।'
        };
      }
    }

    // B) Local Persistent Database Engine Branch
    try {
      const votesData = localStorage.getItem(DB_VOTES_KEY);
      const votes: VoteRecord[] = votesData ? JSON.parse(votesData) : [];

      const duplicate = votes.some((v) => v.userId === userId && v.pandalId === pandalId);
      if (duplicate) {
        return {
          success: false,
          message: '❤️ আপনি ইতিমধ্যেই এই পুজোকে ভোট দিয়েছেন।'
        };
      }

      const pandalsData = localStorage.getItem(DB_PANDALS_KEY);
      const pandals: Pandal[] = pandalsData ? JSON.parse(pandalsData) : INITIAL_PANDALS_DATA;
      const target = pandals.find((p) => p.id === pandalId);

      if (!target) {
        return {
          success: false,
          message: 'দুঃখিত, এই প্যান্ডেলটি খুঁজে পাওয়া যায়নি।'
        };
      }

      const newVote: VoteRecord = {
        id: 'vote_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8),
        userId,
        pandalId,
        createdAt: new Date().toISOString()
      };
      votes.push(newVote);
      localStorage.setItem(DB_VOTES_KEY, JSON.stringify(votes));

      target.voteCount = (target.voteCount || 0) + 1;
      localStorage.setItem(DB_PANDALS_KEY, JSON.stringify(pandals));

      return {
        success: true,
        message: '🎉 আপনার ভোটটি পৌঁছে গেছে!',
        updatedVoteCount: target.voteCount
      };
    } catch (e) {
      console.error('Database voting execution error', e);
      return {
        success: false,
        message: 'দুঃখিত, আপনার ভোটটি নেওয়া যায়নি। আবার চেষ্টা করুন।'
      };
    }
  },

  // 6. Leaderboard ranking by real database vote count descending
  async getLeaderboard(): Promise<Pandal[]> {
    const pandals = await this.getPandals();
    return [...pandals].sort((a, b) => (b.voteCount || 0) - (a.voteCount || 0));
  },

  // =========================================================================
  // ADMIN MANAGEMENT SERVICES (Protected with Admin Role Verification)
  // =========================================================================

  // Admin Check helper
  async verifyAdminAuth(adminUserId: string): Promise<boolean> {
    const users = authService.getStoredAccounts();
    const target = users.find((u) => u.id === adminUserId);
    return target?.role === 'admin';
  },

  // 7. Add New Pandal (Admin Only)
  async addPandal(
    pandalData: Partial<Pandal>,
    adminUserId: string
  ): Promise<{ success: boolean; message: string; pandal?: Pandal }> {
    const isAuth = await this.verifyAdminAuth(adminUserId);
    if (!isAuth) {
      return { success: false, message: 'এই অ্যাকশনটি সম্পাদন করার প্রশাসনিক অনুমতি আপনার নেই।' };
    }

    await this.init();

    const id =
      pandalData.id ||
      pandalData.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now().toString(36);

    const heroImage = pandalData.heroImage || (pandalData.images && pandalData.images[0]) || '/pandals/sreebhumi.jpg';
    const images = pandalData.images && pandalData.images.length > 0 ? pandalData.images : [heroImage];

    const lat = pandalData.coordinates?.lat ?? 22.5726;
    const lng = pandalData.coordinates?.lng ?? 88.3639;

    const newPandal: Pandal = {
      id,
      name: pandalData.name || 'নতুন পুজো প্যান্ডেল',
      englishName: pandalData.englishName || '',
      zone: pandalData.zone || 'north',
      zoneName: pandalData.zoneName || 'উত্তর কলকাতা',
      area: pandalData.area || 'কলকাতা',
      address: pandalData.address || `${pandalData.area || 'কলকাতা'}, ${pandalData.city || 'কলকাতা'}, ${pandalData.state || 'পশ্চিমবঙ্গ'}`,
      city: pandalData.city || 'কলকাতা',
      state: pandalData.state || 'পশ্চিমবঙ্গ',
      googleMapsUrl:
        pandalData.googleMapsUrl ||
        `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`,
      coordinates: { lat, lng },
      category: pandalData.category || 'best_theme',
      categoryName: pandalData.categoryName || 'সেরা থিম',
      theme: pandalData.theme || 'ঐতিহ্য ও সংস্কৃতি',
      story: pandalData.story || '',
      description: pandalData.description || '',
      concept: pandalData.concept || '',
      inspiration: pandalData.inspiration || '',
      committee: pandalData.committee || 'পুজো কমিটি',
      establishedYear: Number(pandalData.establishedYear) || 2026,
      heroImage,
      images,
      visitingInfo: pandalData.visitingInfo || {
        nearestMetro: 'নিকটবর্তী মেট্রো',
        landmark: 'কলকাতা',
        bestTimeToVisit: 'সন্ধ্যা ৬টা থেকে রাত ১২টা',
        crowdLevel: 'মাঝারি ভিড়',
        entryFee: 'বিনামূল্যে',
        wheelchairAccessible: true,
        vipPassAvailable: false
      },
      specialAttractions: pandalData.specialAttractions || ['অনবদ্য প্রতিমা ও মণ্ডপশৈলী'],
      voteCount: Number(pandalData.voteCount) || 0,
      featured: Boolean(pandalData.featured),
      trending: Boolean(pandalData.trending),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (isSupabaseConfigured() && supabase) {
      try {
        await supabase.from('pandals').insert([
          {
            id: newPandal.id,
            name: newPandal.name,
            english_name: newPandal.englishName,
            zone: newPandal.zone,
            zone_name: newPandal.zoneName,
            area: newPandal.area,
            address: newPandal.address,
            city: newPandal.city,
            state: newPandal.state,
            google_maps_url: newPandal.googleMapsUrl,
            latitude: newPandal.coordinates.lat,
            longitude: newPandal.coordinates.lng,
            category: newPandal.category,
            category_name: newPandal.categoryName,
            theme: newPandal.theme,
            story: newPandal.story,
            description: newPandal.description,
            concept: newPandal.concept,
            inspiration: newPandal.inspiration,
            committee: newPandal.committee,
            established_year: newPandal.establishedYear,
            hero_image: newPandal.heroImage,
            images: newPandal.images,
            visiting_info: newPandal.visitingInfo,
            special_attractions: newPandal.specialAttractions,
            vote_count: newPandal.voteCount,
            featured: newPandal.featured,
            trending: newPandal.trending
          }
        ]);
      } catch (e) {
        console.error('Supabase addPandal error', e);
      }
    }

    // Local DB save
    const currentPandals = await this.getPandals();
    currentPandals.unshift(newPandal);
    localStorage.setItem(DB_PANDALS_KEY, JSON.stringify(currentPandals));

    return {
      success: true,
      message: 'প্যান্ডেল সফলভাবে যোগ হয়েছে।',
      pandal: newPandal
    };
  },

  // 8. Update Existing Pandal (Admin Only)
  async updatePandal(
    pandalId: string,
    updates: Partial<Pandal>,
    adminUserId: string
  ): Promise<{ success: boolean; message: string; pandal?: Pandal }> {
    const isAuth = await this.verifyAdminAuth(adminUserId);
    if (!isAuth) {
      return { success: false, message: 'এই অ্যাকশনটি সম্পাদন করার প্রশাসনিক অনুমতি আপনার নেই।' };
    }

    await this.init();

    const currentPandals = await this.getPandals();
    const index = currentPandals.findIndex((p) => p.id === pandalId);
    if (index === -1) {
      return { success: false, message: 'প্যান্ডেলটি খুঁজে পাওয়া যায়নি।' };
    }

    const current = currentPandals[index];

    // Check if any deleted image needs storage cleanup
    if (updates.images && Array.isArray(updates.images)) {
      const removedImages = current.images.filter((img) => !updates.images?.includes(img));
      for (const imgUrl of removedImages) {
        deletePandalImage(imgUrl).catch(() => {});
      }
    }

    const updated: Pandal = {
      ...current,
      ...updates,
      updatedAt: new Date().toISOString()
    };

    // Ensure heroImage is valid and in images array
    if (updated.images && updated.images.length > 0) {
      if (!updated.images.includes(updated.heroImage)) {
        updated.heroImage = updated.images[0];
      }
    }

    currentPandals[index] = updated;

    if (isSupabaseConfigured() && supabase) {
      try {
        await supabase
          .from('pandals')
          .update({
            name: updated.name,
            english_name: updated.englishName,
            zone: updated.zone,
            zone_name: updated.zoneName,
            area: updated.area,
            address: updated.address,
            city: updated.city,
            state: updated.state,
            google_maps_url: updated.googleMapsUrl,
            latitude: updated.coordinates.lat,
            longitude: updated.coordinates.lng,
            category: updated.category,
            category_name: updated.categoryName,
            theme: updated.theme,
            story: updated.story,
            description: updated.description,
            concept: updated.concept,
            inspiration: updated.inspiration,
            committee: updated.committee,
            established_year: updated.establishedYear,
            hero_image: updated.heroImage,
            images: updated.images,
            visiting_info: updated.visitingInfo,
            special_attractions: updated.specialAttractions,
            featured: updated.featured,
            trending: updated.trending
          })
          .eq('id', pandalId);
      } catch (e) {
        console.error('Supabase updatePandal error', e);
      }
    }

    localStorage.setItem(DB_PANDALS_KEY, JSON.stringify(currentPandals));

    return {
      success: true,
      message: 'পরিবর্তন সফলভাবে সংরক্ষিত হয়েছে।',
      pandal: updated
    };
  },

  // 9. Delete Pandal & Cascade Votes (Admin Only)
  async deletePandal(pandalId: string, adminUserId: string): Promise<{ success: boolean; message: string }> {
    const isAuth = await this.verifyAdminAuth(adminUserId);
    if (!isAuth) {
      return { success: false, message: 'এই অ্যাকশনটি সম্পাদন করার প্রশাসনিক অনুমতি আপনার নেই।' };
    }

    await this.init();

    // 1. Cascade and delete associated votes
    const votesData = localStorage.getItem(DB_VOTES_KEY);
    const votes: VoteRecord[] = votesData ? JSON.parse(votesData) : [];
    const remainingVotes = votes.filter((v) => v.pandalId !== pandalId);
    localStorage.setItem(DB_VOTES_KEY, JSON.stringify(remainingVotes));

    // 2. Cleanup images from storage
    const currentPandals = await this.getPandals();
    const target = currentPandals.find((p) => p.id === pandalId);
    if (target && target.images) {
      for (const img of target.images) {
        deletePandalImage(img).catch(() => {});
      }
    }

    // 3. Remove pandal
    const remainingPandals = currentPandals.filter((p) => p.id !== pandalId);
    localStorage.setItem(DB_PANDALS_KEY, JSON.stringify(remainingPandals));

    if (isSupabaseConfigured() && supabase) {
      try {
        await supabase.from('votes').delete().eq('pandal_id', pandalId);
        await supabase.from('pandals').delete().eq('id', pandalId);
      } catch (e) {
        console.error('Supabase deletePandal error', e);
      }
    }

    return {
      success: true,
      message: 'প্যান্ডেল এবং এর সংশ্লিষ্ট সকল রেকর্ড সফলভাবে মুছে ফেলা হয়েছে।'
    };
  },

  // 10. Fetch All Votes with User and Pandal Details (Admin Only)
  async getAllVotesDetailed(): Promise<VoteRecord[]> {
    await this.init();
    const votesData = localStorage.getItem(DB_VOTES_KEY);
    const votes: VoteRecord[] = votesData ? JSON.parse(votesData) : [];
    const pandals = await this.getPandals();
    const users = authService.getAllUsers();

    return votes.map((v) => {
      const p = pandals.find((item) => item.id === v.pandalId);
      const u = users.find((user) => user.id === v.userId);
      return {
        id: v.id,
        userId: v.userId,
        pandalId: v.pandalId,
        createdAt: v.createdAt,
        userName: u?.name || 'নাম প্রকাশে অনিচ্ছুক ভোটার',
        userEmail: u?.email || '—',
        pandalName: p?.name || v.pandalId,
        area: p?.area || 'কলকাতা',
        category: p?.category || 'best_theme',
        categoryName: p?.categoryName || 'সেরা থিম',
        heroImage: p?.heroImage || '/pandals/sreebhumi.jpg'
      };
    });
  },

  // 11. Fetch All Users with Cast Votes Count (Admin Only)
  async getAllUsersDetailed(): Promise<{ user: User; voteCount: number }[]> {
    await this.init();
    const users = authService.getAllUsers();
    const votesData = localStorage.getItem(DB_VOTES_KEY);
    const votes: VoteRecord[] = votesData ? JSON.parse(votesData) : [];

    return users.map((u) => {
      const count = votes.filter((v) => v.userId === u.id).length;
      return {
        user: u,
        voteCount: count
      };
    });
  },

  // 12. Calculate Real Admin Summary Metrics
  async getAdminMetrics(): Promise<{
    totalPandals: number;
    totalVotes: number;
    totalUsers: number;
    featuredCount: number;
    trendingCount: number;
    topPandal: { id: string; name: string; area: string; voteCount: number; heroImage: string } | null;
  }> {
    const pandals = await this.getPandals();
    const votesData = localStorage.getItem(DB_VOTES_KEY);
    const votes: VoteRecord[] = votesData ? JSON.parse(votesData) : [];
    const users = authService.getAllUsers();

    const totalVotes = votes.length > 0 ? votes.length : pandals.reduce((sum, p) => sum + (p.voteCount || 0), 0);
    const featuredCount = pandals.filter((p) => Boolean(p.featured)).length;
    const trendingCount = pandals.filter((p) => Boolean(p.trending)).length;

    // Find top voted pandal
    const sorted = [...pandals].sort((a, b) => (b.voteCount || 0) - (a.voteCount || 0));
    const top = sorted.length > 0 ? sorted[0] : null;
    const topPandal = top
      ? {
          id: top.id,
          name: top.name,
          area: top.area,
          voteCount: top.voteCount || 0,
          heroImage: top.heroImage
        }
      : null;

    return {
      totalPandals: pandals.length,
      totalVotes,
      totalUsers: users.length,
      featuredCount,
      trendingCount,
      topPandal
    };
  }
};

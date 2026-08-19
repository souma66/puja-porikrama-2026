export type CategoryId = 
  | 'all'
  | 'trending'
  | 'best_overall'
  | 'best_theme'
  | 'best_traditional'
  | 'best_lighting'
  | 'best_decor'
  | 'best_concept'
  | 'award_winner';

export type ZoneId = 'all' | 'north' | 'south' | 'central' | 'saltlake' | 'howrah';

export type CrowdLevel = 'স্বাভাবিক' | 'মাঝারি ভিড়' | 'প্রচণ্ড ভিড়' | 'তুঙ্গে ভিড়';

export interface VisitingInfo {
  nearestMetro: string;
  landmark: string;
  bestTimeToVisit: string;
  crowdLevel: CrowdLevel;
  entryFee: string;
  wheelchairAccessible: boolean;
  vipPassAvailable: boolean;
}

export interface Pandal {
  id: string;
  name: string;
  englishName: string;
  zone: ZoneId;
  zoneName: string;
  area: string;
  address?: string;
  city?: string;
  state?: string;
  googleMapsUrl?: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  category: CategoryId;
  categoryName: string;
  theme: string;
  story: string;
  description: string;
  concept?: string;
  inspiration?: string;
  committee: string;
  establishedYear: number;
  heroImage: string;
  images: string[];
  visitingInfo: VisitingInfo;
  specialAttractions: string[];
  voteCount: number;
  featured: boolean;
  trending: boolean;
  distanceKm?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role?: 'user' | 'admin' | 'committee';
  createdAt?: string;
}

export interface StoredUserAccount extends User {
  passwordHash: string;
}

export interface VoteRecord {
  id: string;
  userId: string;
  pandalId: string;
  createdAt: string;
  userName?: string;
  userEmail?: string;
  pandalName?: string;
  area?: string;
  category?: string;
  categoryName?: string;
  heroImage?: string;
}

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  shortName?: string;
  icon: string;
  tagline: string;
  badgeColor: string;
}

export type TabType = 
  | 'home' 
  | 'pandals' 
  | 'categories' 
  | 'leaderboard' 
  | 'my-votes' 
  | 'about'
  | 'login'
  | 'signup'
  | 'profile'
  | 'admin'
  | '404';

export type AdminTab = 
  | 'dashboard' 
  | 'pandals' 
  | 'new-pandal' 
  | 'edit-pandal' 
  | 'votes' 
  | 'users' 
  | 'settings';

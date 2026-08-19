import { CategoryInfo } from '../types';

export const CATEGORIES_DATA: CategoryInfo[] = [
  {
    id: 'all',
    name: 'সব প্যান্ডেল',
    shortName: 'সব',
    icon: '🪔',
    tagline: 'শহরের সমস্ত ঐতিহ্যবাহী ও আধুনিক পুজো',
    badgeColor: '#A81C28'
  },
  {
    id: 'trending',
    name: 'এখন ট্রেন্ডিং',
    shortName: 'ট্রেন্ডিং',
    icon: '🔥',
    tagline: 'দর্শনার্থীদের উপচে পড়া ভিড় ও সোশ্যাল মিডিয়ায় ভাইরাল',
    badgeColor: '#E65100'
  },
  {
    id: 'best_overall',
    name: 'সেরার সেরা',
    shortName: 'সেরা',
    icon: '👑',
    tagline: 'জনতার ভোটে শীর্ষস্থানে থাকা মহিমান্বিত পুজো',
    badgeColor: '#D4AF37'
  },
  {
    id: 'best_theme',
    name: 'সেরা থিম',
    shortName: 'থিম',
    icon: '🎨',
    tagline: 'অসামান্য শিল্পকলা, মৌলিক রূপায়ণ ও সৃষ্টিশীলতা',
    badgeColor: '#8E24AA'
  },
  {
    id: 'best_traditional',
    name: 'সেরা সাবেকিয়ানা',
    shortName: 'সাবেকিয়ানা',
    icon: '🏛️',
    tagline: 'একচালা ডাকের সাজ ও শতাব্দী প্রাচীন বনেদি ঐতিহ্য',
    badgeColor: '#5D4037'
  },
  {
    id: 'best_lighting',
    name: 'সেরা আলোকসজ্জা',
    shortName: 'আলোকসজ্জা',
    icon: '💡',
    tagline: 'চন্দননগরের মায়াবী আলো ও বর্ণিল আলোকচ্ছটা',
    badgeColor: '#F57F17'
  },
  {
    id: 'best_decor',
    name: 'সেরা সাজসজ্জা',
    shortName: 'সাজসজ্জা',
    icon: '🌸',
    tagline: 'অভিনব হস্তশিল্প ও পরিবেশবান্ধব নান্দনিক মণ্ডপসজ্জা',
    badgeColor: '#D81B60'
  },
  {
    id: 'best_concept',
    name: 'সেরা ভাবনা',
    shortName: 'ভাবনা',
    icon: '💭',
    tagline: 'সমাজসচেতন বার্তা ও হৃদয়স্পর্শী থিম ভাবনা',
    badgeColor: '#00897B'
  },
  {
    id: 'award_winner',
    name: 'পুরস্কারপ্রাপ্ত',
    shortName: 'পুরস্কারপ্রাপ্ত',
    icon: '🏆',
    tagline: 'বিগত বছরগুলির সেরা সম্মান ও বিশেষ জুরি পুরস্কারজয়ী',
    badgeColor: '#C2185B'
  }
];

export const ZONES_DATA = [
  { id: 'all', name: 'সকল এলাকা' },
  { id: 'north', name: 'উত্তর কলকাতা' },
  { id: 'south', name: 'দক্ষিণ কলকাতা' },
  { id: 'saltlake', name: 'সল্টলেক ও নিউ টাউন' },
  { id: 'central', name: 'মধ্য কলকাতা' },
  { id: 'howrah', name: 'হাওড়া ও শহরতলি' }
] as const;

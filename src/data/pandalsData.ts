import { Pandal } from '../types';

export const INITIAL_PANDALS_DATA: Pandal[] = [
  {
    id: 'sreebhumi-sporting',
    name: 'শ্রীভূমি স্পোর্টিং ক্লাব',
    englishName: 'Sreebhumi Sporting Club',
    zone: 'north',
    zoneName: 'উত্তর কলকাতা (লেক টাউন)',
    area: 'লেক টাউন, ভিআইপি রোড',
    coordinates: {
      lat: 22.5978,
      lng: 88.4042
    },
    category: 'best_lighting',
    categoryName: 'সেরা আলোকসজ্জা',
    theme: 'তিরুপতি বালাজি মহাতীর্থ ও স্বর্ণাভ আলোকসজ্জা',
    story: 'দক্ষিণ ভারতের বিখ্যাত তিরুপতি বালাজি মন্দিরের আদলে তৈরি বিশাল রাজকীয় মণ্ডপ। চন্দননগরের বিখ্যাত শিল্পীদের চোখ ধাঁধানো আলোকসজ্জা ও দেবীর অঙ্গজুড়ে খাঁটি সোনার বহুমূল্য অলঙ্কার এই পুজোর প্রধান বিশেষত্ব।',
    description: 'ভিআইপি রোডের অন্যতম সেরা আকর্ষণ শ্রীভূমি স্পোর্টিং ক্লাব প্রতি বছরই তার বিশালত্ব এবং জাঁকজমক দিয়ে কোটি কোটি দর্শনার্থীকে মোহিত করে।',
    committee: 'শ্রীভূমি স্পোর্টিং ক্লাব পুজো কমিটি',
    establishedYear: 1969,
    heroImage: '/pandals/sreebhumi.jpg',
    images: [
      '/pandals/sreebhumi.jpg',
      '/pandals/santosh-mitra.jpg',
      '/pandals/deshapriya.jpg'
    ],
    visitingInfo: {
      nearestMetro: 'বেলগাছিয়া মেট্রো / উল্টোডাঙা স্টেশন',
      landmark: 'লেক টাউন ক্লক টাওয়ারের বিপরীতে',
      bestTimeToVisit: 'দুপুর ১২টা থেকে বিকেল ৪টা (কম ভিড়ের জন্য)',
      crowdLevel: 'তুঙ্গে ভিড়',
      entryFee: 'বিনামূল্যে',
      wheelchairAccessible: true,
      vipPassAvailable: true
    },
    specialAttractions: [
      'খাঁটি সোনার গহনায় সজ্জিত প্রতিমা',
      'চন্দননগরের অ্যানিমেটেড এলইডি লাইটিং শো',
      'বিশাল রাজকীয় গোপুরম স্থাপত্য'
    ],
    voteCount: 4820,
    featured: true,
    trending: true
  },
  {
    id: 'santosh-mitra-square',
    name: 'সন্তোষ মিত্র স্কোয়ার',
    englishName: 'Santosh Mitra Square (Lebutala)',
    zone: 'central',
    zoneName: 'মধ্য কলকাতা',
    area: 'লেবুবাগান, শিয়ালদহ',
    coordinates: {
      lat: 22.5684,
      lng: 88.3664
    },
    category: 'best_theme',
    categoryName: 'সেরা থিম',
    theme: 'লাস ভেগাস স্ফিয়ার ও থ্রি-ডি লাইট শো',
    story: 'অত্যাধুনিক প্রযুক্তির সংমিশ্রণে মণ্ডপ প্রাঙ্গণে নির্মিত হয়েছে এক গোলকধাঁধা আলো ও শব্দের সুরলহরী। থ্রি-ডি প্রজেকশন ম্যাপিং-এর সাহায্যে মা দুর্গার অসুর বধের পৌরাণিক আখ্যান দর্শকদের সামনে জীবন্ত হয়ে উঠেছে।',
    description: 'মধ্য কলকাতার অন্যতম প্রধান পুজো যা প্রতি বছর অভূতপূর্ব আলো ও প্রযুক্তির মেলবন্ধনে খবরের শিরোনামে থাকে।',
    committee: 'সন্তোষ মিত্র স্কোয়ার সর্বজনীন দুর্গোৎসব সমিতি',
    establishedYear: 1936,
    heroImage: '/pandals/santosh-mitra.jpg',
    images: [
      '/pandals/santosh-mitra.jpg',
      '/pandals/sreebhumi.jpg',
      '/pandals/college-square.jpg'
    ],
    visitingInfo: {
      nearestMetro: 'শিয়ালদহ মেট্রো / সেন্ট্রাল মেট্রো স্টেশন',
      landmark: 'শিয়ালদহ ফ্লাইওভার ও সন্তোষ মিত্র পার্ক',
      bestTimeToVisit: 'সকাল ১১টা থেকে দুপুর ৩টা',
      crowdLevel: 'প্রচণ্ড ভিড়',
      entryFee: 'বিনামূল্যে',
      wheelchairAccessible: true,
      vipPassAvailable: true
    },
    specialAttractions: [
      '৩৬০ ডিগ্রি লেজার প্রজেকশন ম্যাপিং',
      'প্রতি ঘণ্টায় দেবীর আবির্ভাবের বিশেষ অডিও-ভিজ্যুয়াল শো',
      'সুবিশাল ডিজিটাল স্ফিয়ার মণ্ডপ'
    ],
    voteCount: 4610,
    featured: true,
    trending: true
  },
  {
    id: 'ekdalia-evergreen',
    name: 'একডালিয়া এভারগ্রিন ক্লাব',
    englishName: 'Ekdalia Evergreen Club',
    zone: 'south',
    zoneName: 'দক্ষিণ কলকাতা (গড়িয়াহাট)',
    area: 'গড়িয়াহাট রোড, বালিগঞ্জ',
    coordinates: {
      lat: 22.5195,
      lng: 88.3662
    },
    category: 'best_traditional',
    categoryName: 'সেরা সাবেকিয়ানা',
    theme: 'অনুপম ডাকের সাজ ও শতাব্দী প্রাচীন ভারতীয় রাজবাড়ি',
    story: 'প্রয়াত সুব্রত মুখার্জির স্মৃতিবিজড়িত এই পুজো কলকাতার সবচেয়ে খাঁটি বনেদি ঘরানার প্রতীক। খাঁটি শোলার নিখুঁত ডাকের সাজে প্রতিমা ও মধ্যযুগীয় ভারতীয় মন্দির স্থাপত্যের অনুকরণে তৈরি কাঠের কারুকার্যময় মণ্ডপ।',
    description: 'দক্ষিণ কলকাতার ঐতিহ্যের প্রাণকেন্দ্র। প্রতিমার সৌম্য শান্ত রূপ এবং সুবিশাল ইউরোপীয় ঝাড়বাতি দর্শনার্থীদের মন জুড়িয়ে দেয়।',
    committee: 'একডালিয়া এভারগ্রিন ক্লাব',
    establishedYear: 1951,
    heroImage: '/pandals/ekdalia.jpg',
    images: [
      '/pandals/ekdalia.jpg',
      '/pandals/bagbazar.jpg',
      '/pandals/suruchi.jpg'
    ],
    visitingInfo: {
      nearestMetro: 'কালীঘাট মেট্রো / গড়িয়াহাট মোড়',
      landmark: 'গড়িয়াহাট প্যান্টালুনস সংলগ্ন একডালিয়া রোড',
      bestTimeToVisit: 'সকাল ৯টা থেকে দুপুর ১২টা অথবা ভোর ৩টা',
      crowdLevel: 'মাঝারি ভিড়',
      entryFee: 'বিনামূল্যে',
      wheelchairAccessible: true,
      vipPassAvailable: false
    },
    specialAttractions: [
      'জার্মানি থেকে আনা বিশাল ক্রিস্টাল ঝাড়বাতি',
      'সনাতন একচালা ডাকের সাজে মায়ের মহিমাময় রূপ',
      'ঐতিহ্যবাহী ঢাকের বাদ্যি ও ধুনুচি আরতি'
    ],
    voteCount: 4350,
    featured: true,
    trending: false
  },
  {
    id: 'suruchi-sangha',
    name: 'সুরুচি সংঘ',
    englishName: 'Suruchi Sangha',
    zone: 'south',
    zoneName: 'দক্ষিণ কলকাতা (নিউ আলিপুর)',
    area: 'নিউ আলিপুর',
    coordinates: {
      lat: 22.5089,
      lng: 88.3308
    },
    category: 'best_concept',
    categoryName: 'সেরা ভাবনা',
    theme: 'মাটির গন্ধ, শিল্পীর ছন্দ: লোকশিল্পের পুনর্জাগরণ',
    story: 'বাংলার সুপ্রাচীন পটচিত্র, টেরাকোটা ও কাঠের পুতুল শিল্পের জীবন্ত প্রতিচ্ছবি। গ্রামীণ বাংলার লোকশিল্পীদের হাতে গড়া প্রাকৃতিক উপকরণে সাজানো হয়েছে সমগ্র মণ্ডপ।',
    description: 'প্রতি বছরই ভারতীয় কোনো একটি রাজ্য বা বিশেষ সামাজিক বার্তাকে তুলে ধরা সুরুচি সংঘের বিশেষ ঐতিহ্য।',
    committee: 'সুরুচি সংঘ দুর্গোৎসব সমিতি',
    establishedYear: 1954,
    heroImage: '/pandals/suruchi.jpg',
    images: [
      '/pandals/suruchi.jpg',
      '/pandals/chetla.jpg',
      '/pandals/ekdalia.jpg'
    ],
    visitingInfo: {
      nearestMetro: 'মজুমদার পার্ক / তারাতলা মেট্রো স্টেশন',
      landmark: 'নিউ আলিপুর পেট্রোল পাম্পের নিকট',
      bestTimeToVisit: 'দুপুর ২টা থেকে বিকেল ৫টা',
      crowdLevel: 'প্রচণ্ড ভিড়',
      entryFee: 'বিনামূল্যে',
      wheelchairAccessible: true,
      vipPassAvailable: true
    },
    specialAttractions: [
      'বিশেষ থিম মিউজিক ও সুরের জাদু',
      'হাতে তৈরি প্রাকৃতিক রঙের পটচিত্র',
      'অভিনব পরিবেশবান্ধব টেরাকোটা প্রতিমা'
    ],
    voteCount: 3980,
    featured: true,
    trending: true
  },
  {
    id: 'deshapriya-park',
    name: 'দেশপ্রিয় পার্ক',
    englishName: 'Deshapriya Park',
    zone: 'south',
    zoneName: 'দক্ষিণ কলকাতা (রাসবিহারী)',
    area: 'রাসবিহারী এভিনিউ',
    coordinates: {
      lat: 22.5186,
      lng: 88.3547
    },
    category: 'award_winner',
    categoryName: 'পুরস্কারপ্রাপ্ত',
    theme: 'পৌরাণিক দেবলোক ও মেঘমন্দ্র মহাপ্রাসাদ',
    story: 'স্বর্গলোকের অপ্সরা ও দেবদূতদের আবহে সাজানো হয়েছে সুবিশাল মণ্ডপ। সাদা ও সোনালী রঙের সংমিশ্রণে যেন মেঘের ওপর দাঁড়িয়ে এক স্বর্গীয় মন্দির।',
    description: 'বিশাল খোলা প্রাঙ্গণ এবং আকাশছোঁয়া স্থাপত্যের জন্য দেশপ্রিয় পার্ক দক্ষিণ কলকাতার মানুষের অন্যতম প্রধান আকর্ষণ।',
    committee: 'দেশপ্রিয় পার্ক পুজো কমিটি',
    establishedYear: 1938,
    heroImage: '/pandals/deshapriya.jpg',
    images: [
      '/pandals/deshapriya.jpg',
      '/pandals/tridhara.jpg',
      '/pandals/sreebhumi.jpg'
    ],
    visitingInfo: {
      nearestMetro: 'কালীঘাট মেট্রো স্টেশন',
      landmark: 'রাসবিহারী ক্রসিং সংলগ্ন দেশপ্রিয় পার্ক মাঠ',
      bestTimeToVisit: 'সকাল ১০টা থেকে দুপুর ২টা',
      crowdLevel: 'তুঙ্গে ভিড়',
      entryFee: 'বিনামূল্যে',
      wheelchairAccessible: true,
      vipPassAvailable: true
    },
    specialAttractions: [
      'মেঘের মায়াবী কুয়াশা এফেক্ট মণ্ডপজুড়ে',
      '৭০ ফুট সুউচ্চ ভাস্কর্যমণ্ডিত তোরণ',
      'অপূর্ব জীবন্ত শ্বেতবর্ণ প্রতিমা'
    ],
    voteCount: 3840,
    featured: true,
    trending: true
  },
  {
    id: 'behala-nutan-sangha',
    name: 'বেহালা নূতন সংঘ',
    englishName: 'Behala Nutan Sangha',
    zone: 'south',
    zoneName: 'দক্ষিণ কলকাতা (বেহালা)',
    area: 'বেহালা চণ্ডীতলা',
    coordinates: {
      lat: 22.4965,
      lng: 88.3189
    },
    category: 'best_decor',
    categoryName: 'সেরা সাজসজ্জা',
    theme: 'সময়ের স্রোতে হারানো শৈশব ও কাঠের পুতুল',
    story: 'পুরনো দিনের ফেলে আসা শৈশবের স্মৃতি, কাঠের তৈরি লাটিম, ডাংগুলি ও রঙিন কাঁচের মার্বেল দিয়ে সম্পূর্ণ মণ্ডপটি গড়ে তোলা হয়েছে। ইনস্টলেশন আর্টের এক অনন্য নিদর্শন।',
    description: 'শিল্পী সনাতন দিন্দার সৃজনে প্রতি বছরই ভাবুক ও শিল্পপ্রেমী দর্শকদের প্রধান গন্তব্য হয়ে ওঠে বেহালা নূতন সংঘ।',
    committee: 'বেহালা নূতন সংঘ',
    establishedYear: 1968,
    heroImage: '/pandals/behala-nutan.jpg',
    images: [
      '/pandals/behala-nutan.jpg',
      '/pandals/suruchi.jpg',
      '/pandals/santosh-mitra.jpg'
    ],
    visitingInfo: {
      nearestMetro: 'তারাতলা মেট্রো / বেহালা ট্রাম ডিপো',
      landmark: 'বেহালা চৌরাস্তা ও চণ্ডীতলা রোড',
      bestTimeToVisit: 'দুপুর ১২টা থেকে বিকেল ৩টা',
      crowdLevel: 'মাঝারি ভিড়',
      entryFee: 'বিনামূল্যে',
      wheelchairAccessible: true,
      vipPassAvailable: false
    },
    specialAttractions: [
      'শিল্পী সনাতন দিন্দার ভাবনাময় প্রতিমা রূপায়ণ',
      'লাখো হস্তনির্মিত কাঠের খেলনার ইনস্টলেশন',
      'হৃদয়ছোঁয়া আবহসংগীত'
    ],
    voteCount: 3520,
    featured: false,
    trending: true
  },
  {
    id: 'bagbazar-sarbojanin',
    name: 'বাগবাজার সর্বজনীন দুর্গোৎসব',
    englishName: 'Bagbazar Sarbojanin',
    zone: 'north',
    zoneName: 'উত্তর কলকাতা (বাগবাজার)',
    area: 'বাগবাজার ঘাট রোড',
    coordinates: {
      lat: 22.6022,
      lng: 88.3683
    },
    category: 'best_traditional',
    categoryName: 'সেরা সাবেকিয়ানা',
    theme: 'শতবর্ষের অমলিন ঐতিহ্য ও একচালা ডাকের সাজ',
    story: 'কলকাতার সবচেয়ে প্রাচীন ও ঐতিহ্যবাহী সর্বজনীন দুর্গোৎসব। সুভাষচন্দ্র বসু থেকে শুরু করে বহু মনীষীর স্মৃতিধন্য এই পুজো আজও বজায় রেখেছে খাঁটি বাঙালি রীতিনীতি ও বিজয়ার ঐতিহাসিক সিঁদুরখেলা।',
    description: 'উত্তর কলকাতার ঐতিহ্যের প্রতীক বাগবাজার সর্বজনীন। মায়ের চিরায়ত প্রতিমা দর্শন না করলে বাঙালির পুজো পরিক্রমা অপূর্ণ থেকে যায়।',
    committee: 'বাগবাজার সর্বজনীন দুর্গোৎসব ও প্রদর্শনী কমিটি',
    establishedYear: 1919,
    heroImage: '/pandals/bagbazar.jpg',
    images: [
      '/pandals/bagbazar.jpg',
      '/pandals/ekdalia.jpg',
      '/pandals/sreebhumi.jpg'
    ],
    visitingInfo: {
      nearestMetro: 'শ্যামবাজার মেট্রো স্টেশন',
      landmark: 'বাগবাজার ঘাট সংলগ্ন প্রাঙ্গণ',
      bestTimeToVisit: 'সকাল ৮টা থেকে বেলা ১১টা',
      crowdLevel: 'প্রচণ্ড ভিড়',
      entryFee: 'বিনামূল্যে',
      wheelchairAccessible: true,
      vipPassAvailable: false
    },
    specialAttractions: [
      'দশমীর ঐতিহাসিক সুবিশাল সিঁদুরখেলা',
      'ঐতিহ্যবাহী বিসর্জনের শোভাযাত্রা',
      'খাঁটি বাঙালি ঘরানার মেলা ও ভোগ প্রসাদ'
    ],
    voteCount: 3670,
    featured: true,
    trending: false
  },
  {
    id: 'tridhara-sammilani',
    name: 'ত্রিধারা সম্মিলনী',
    englishName: 'Tridhara Sammilani',
    zone: 'south',
    zoneName: 'দক্ষিণ কলকাতা (মনোহরপুকুর)',
    area: 'মনোহরপুকুর রোড, দেশপ্রিয় পার্কের কাছে',
    coordinates: {
      lat: 22.5173,
      lng: 88.3512
    },
    category: 'best_theme',
    categoryName: 'সেরা থিম',
    theme: 'মানুষ ও প্রকৃতির আত্মিক মৈত্রী: জীবনের স্পন্দন',
    story: 'প্রকৃতির ভারসাম্য রক্ষা ও মানবজীবনের অস্তিত্বকে ফুটিয়ে তোলা হয়েছে কাঠ, বাঁশ, পাট ও জীবন্ত গাছের সমন্বয়ে গঠিত এক বিশাল ইকোলজিক্যাল মণ্ডপে।',
    description: 'দক্ষিণ কলকাতার অন্যতম ভিড় টানার মূল কেন্দ্র। থিম ভাবনায় অনন্য রুচিশীলতার কারণে ত্রিধারা প্রতিবার দর্শকদের তাক লাগিয়ে দেয়।',
    committee: 'ত্রিধারা সম্মিলনী',
    establishedYear: 1947,
    heroImage: '/pandals/tridhara.jpg',
    images: [
      '/pandals/tridhara.jpg',
      '/pandals/deshapriya.jpg',
      '/pandals/suruchi.jpg'
    ],
    visitingInfo: {
      nearestMetro: 'কালীঘাট / যতীন দাস পার্ক মেট্রো স্টেশন',
      landmark: 'মনোহরপুকুর ক্রসিং',
      bestTimeToVisit: 'দুপুর ১২টা থেকে বিকেল ৪টা',
      crowdLevel: 'প্রচণ্ড ভিড়',
      entryFee: 'বিনামূল্যে',
      wheelchairAccessible: true,
      vipPassAvailable: true
    },
    specialAttractions: [
      'জীবন্ত সবুজ বৃক্ষরাজির মণ্ডপ সজ্জা',
      'বিশেষ আলো-ছায়ার নাটকীয় আবহ',
      'পরম স্নেহময়ী মাতৃরূপ প্রতিমা'
    ],
    voteCount: 3410,
    featured: true,
    trending: true
  },
  {
    id: 'chetla-agrani',
    name: 'চেতলা অগ্রণী ক্লাব',
    englishName: 'Chetla Agrani Club',
    zone: 'south',
    zoneName: 'দক্ষিণ কলকাতা (চেতলা)',
    area: 'চেতলা পার্ক রোড',
    coordinates: {
      lat: 22.5132,
      lng: 88.3371
    },
    category: 'best_concept',
    categoryName: 'সেরা ভাবনা',
    theme: 'মাটির টান ও শত হস্তের সৃষ্টিযজ্ঞ',
    story: 'হাজার হাজার মাটির কলসি, ভাঁড় ও ছাঁচের মাধ্যমে এক অনন্য মহাকাব্যিক রূপ ফুটিয়ে তোলা হয়েছে। বাংলার মাটি ও মানুষের যোগসূত্রকে নান্দনিকভাবে উপস্থাপন করা হয়েছে।',
    description: 'কলকাতা পুরসভার মেয়রের পুজো নামে পরিচিত চেতলা অগ্রণী সবসময়ই সৃষ্টিশীলতায় নতুন দিগন্ত উন্মোচন করে।',
    committee: 'চেতলা অগ্রণী ক্লাব',
    establishedYear: 1959,
    heroImage: '/pandals/chetla.jpg',
    images: [
      '/pandals/chetla.jpg',
      '/pandals/suruchi.jpg',
      '/pandals/behala-nutan.jpg'
    ],
    visitingInfo: {
      nearestMetro: 'কালীঘাট / রবীন্দ্র সরোবর মেট্রো',
      landmark: 'চেতলা লক গেট ব্রিজ সংলগ্ন পার্ক',
      bestTimeToVisit: 'সকাল ১১টা থেকে দুপুর ২টা',
      crowdLevel: 'প্রচণ্ড ভিড়',
      entryFee: 'বিনামূল্যে',
      wheelchairAccessible: true,
      vipPassAvailable: true
    },
    specialAttractions: [
      'হাজার হাজার পোড়ামাটির প্রদীপের আলোর রোশনাই',
      'শিল্পী সুব্রত বন্দ্যোপাধ্যায়ের শিল্প নির্দেশনা',
      'মাটির সোঁদা গন্ধমাখা অনন্য আবহ'
    ],
    voteCount: 3290,
    featured: false,
    trending: true
  },
  {
    id: 'mohammad-ali-park',
    name: 'মহম্মদ আলী পার্ক',
    englishName: 'Mohammad Ali Park',
    zone: 'central',
    zoneName: 'মধ্য কলকাতা (এমজি রোড)',
    area: 'মহাত্মা গান্ধী রোড',
    coordinates: {
      lat: 22.5791,
      lng: 88.3614
    },
    category: 'award_winner',
    categoryName: 'পুরস্কারপ্রাপ্ত',
    theme: 'মরুভূমির সোনালী কেল্লা ও রাজস্থানী স্থাপত্য',
    story: 'জয়সলমীরের সোনালী দুর্গের অনুকরণে তৈরি সুবিশাল স্থাপত্য। জলাধারের মাঝে প্রস্ফুটিত পদ্মের ওপর মায়ের অপূর্ব অপরূপ মূর্তি দর্শনার্থীদের দৃষ্টি আকর্ষণ করে।',
    description: 'মধ্য কলকাতার অন্যতম প্রাচীন ও সবচেয়ে জমকালো পুজো, যেখানে জলে প্রতিবিম্বিত আলোর দৃশ্য অপরূপ।',
    committee: 'মহম্মদ আলী পার্ক সর্বজনীন দুর্গোৎসব কমিটি',
    establishedYear: 1969,
    heroImage: '/pandals/mohammad-ali.jpg',
    images: [
      '/pandals/mohammad-ali.jpg',
      '/pandals/college-square.jpg',
      '/pandals/sreebhumi.jpg'
    ],
    visitingInfo: {
      nearestMetro: 'মহাত্মা গান্ধী রোড (এমজি রোড) মেট্রো স্টেশন',
      landmark: 'কলেজ স্ট্রিট ও সিআর এভিনিউ সংযোগস্থল',
      bestTimeToVisit: 'দুপুর ১২টা থেকে বিকেল ৩টা',
      crowdLevel: 'মাঝারি ভিড়',
      entryFee: 'বিনামূল্যে',
      wheelchairAccessible: true,
      vipPassAvailable: false
    },
    specialAttractions: [
      'জলের ওপর ভাসমান আলোকসজ্জা',
      'সূক্ষ্ম রাজস্থানী জালি নকশার কারুকাজ',
      'ঐতিহ্যবাহী ঝাড়বাতি শোভিত প্রতিমা'
    ],
    voteCount: 3120,
    featured: false,
    trending: false
  },
  {
    id: 'fd-block-saltlake',
    name: 'সল্টলেক এফডি ব্লক',
    englishName: 'FD Block Salt Lake',
    zone: 'saltlake',
    zoneName: 'সল্টলেক ও নিউ টাউন',
    area: 'এফডি ব্লক পার্ক, সেক্টর ৩, সল্টলেক',
    coordinates: {
      lat: 22.5828,
      lng: 88.4116
    },
    category: 'best_decor',
    categoryName: 'সেরা সাজসজ্জা',
    theme: 'হিমালয়ের তুষারশুভ্র বরফমহল ও রূপকথার রাজ্য',
    story: 'কৃত্রিম বরফের আবহ ও শুভ্র স্ফটিক পাথরের আলোয় তৈরি হয়েছে এক রূপকথার জাদুকরী প্রাসাদ। মণ্ডপে পা রাখলেই হিমেল বাতাস ও অলৌকিক রূপের অনুভূতি পাওয়া যায়।',
    description: 'উপনগরী সল্টলেকের সেরা পুজো হিসেবে প্রতি বছর লাখ লাখ পরিবারের পছন্দের শীর্ষে থাকে এফডি ব্লক।',
    committee: 'এফডি ব্লক রেসিডেন্টস অ্যাসোসিয়েশন',
    establishedYear: 1984,
    heroImage: '/pandals/fd-block.jpg',
    images: [
      '/pandals/fd-block.jpg',
      '/pandals/sreebhumi.jpg',
      '/pandals/deshapriya.jpg'
    ],
    visitingInfo: {
      nearestMetro: 'সল্টলেক করুণাময়ী / সেন্ট্রাল পার্ক মেট্রো স্টেশন',
      landmark: 'করুণাময়ী বাস টার্মিনাসের বিপরীতে এফডি পার্ক',
      bestTimeToVisit: 'বিকেল ৪টা থেকে সন্ধ্যা ৬টা',
      crowdLevel: 'মাঝারি ভিড়',
      entryFee: 'বিনামূল্যে',
      wheelchairAccessible: true,
      vipPassAvailable: true
    },
    specialAttractions: [
      'শিশুদের জন্য বিশেষ রূপকথার কর্নার',
      'স্নো-ফল ইফেক্ট ও ঠাণ্ডা হাওয়ার বিশেষ ব্যবস্থা',
      'নান্দনিক পরিবেশবান্ধব ফুড স্টল ও হস্তশিল্প মেলা'
    ],
    voteCount: 2980,
    featured: true,
    trending: false
  },
  {
    id: 'college-square',
    name: 'কলেজ স্কোয়ার সর্বজনীন',
    englishName: 'College Square',
    zone: 'central',
    zoneName: 'মধ্য কলকাতা (কলেজ স্ট্রিট)',
    area: 'কলেজ স্ট্রিট, বইপাড়া',
    coordinates: {
      lat: 22.5746,
      lng: 88.3639
    },
    category: 'best_lighting',
    categoryName: 'সেরা আলোকসজ্জা',
    theme: 'জলের বুকে ভাসমান আলোকচ্ছটা ও সুবর্ণ মন্দির',
    story: 'কলেজ স্কোয়ারের সুবিশাল দিঘির জলে প্রতিবিম্বিত লক্ষ লক্ষ চন্দননগরের টুনি ও এলইডি আলোর প্রতিফলন কলকাতার দুর্গাপুজোর এক অবিস্মরণীয় দৃশ্য।',
    description: 'বইপাড়ার ঐতিহ্য আর আলোকসজ্জার জাদুতে কলেজ স্কোয়ার আজও মধ্য কলকাতার সবচেয়ে প্রাণবন্ত পুজো।',
    committee: 'কলেজ স্কোয়ার সর্বজনীন দুর্গোৎসব সমিতি',
    establishedYear: 1948,
    heroImage: '/pandals/college-square.jpg',
    images: [
      '/pandals/college-square.jpg',
      '/pandals/mohammad-ali.jpg',
      '/pandals/santosh-mitra.jpg'
    ],
    visitingInfo: {
      nearestMetro: 'সেন্ট্রাল / মহাত্মা গান্ধী রোড মেট্রো',
      landmark: 'কলকাতা বিশ্ববিদ্যালয় ও প্রেসিডেন্সির মাঝে',
      bestTimeToVisit: 'রাত ১২টার পর (আলোর প্রতিফলন ভালোভাবে দেখার জন্য)',
      crowdLevel: 'প্রচণ্ড ভিড়',
      entryFee: 'বিনামূল্যে',
      wheelchairAccessible: true,
      vipPassAvailable: false
    },
    specialAttractions: [
      'দিঘির জলে নিখুঁত প্রতিবিম্বিত আলোকচিত্র',
      'সাবেকি ঐতিহ্যবাহী প্রতিমা দর্শন',
      'ঐতিহাসিক বইপাড়ার উৎসবের মেজাজ'
    ],
    voteCount: 2890,
    featured: false,
    trending: true
  }
];

# Mobile-First Festival Experience — পুজো পরিক্রমা ২০২৬

The **“পুজো পরিক্রমা ২০২৬”** application has been transformed into a **mobile-first Durga Puja festival experience**, maintaining all existing features, database logic, authentication, and admin tools while ensuring responsive scaling up to desktop screens.

---

## 📱 Mobile-First Features & Polish

### 1. 🧭 Mobile Bottom Navigation Bar (`MobileBottomNav.tsx`)
- **Fixed Bottom Thumb Bar**:
  - 🏠 **হোম** (`home`)
  - 🪔 **প্যান্ডেল** (`pandals`)
  - 🏆 **সেরা** (`leaderboard`)
  - ❤️ **আমার ভোট** (`my-votes`)
  - ☰ **আরও** (Opens sleek mobile slide-up drawer for Categories, About, Profile/Login, Admin, and Dhak Audio)
- **Active Tab Highlighting**: Golden top indicator, illuminated icon glow, and bold Bengali typography.
- **Safe Content Spacing**: `padding-bottom: 5.5rem` on mobile so no button or text is obscured.

### 2. 🔝 Compact Mobile Header (`Navbar.tsx`)
- **Left**: **পুজো পরিক্রমা 🪔 ২০২৬** logo badge.
- **Right**:
  - 🔍 **Search icon**: Instant one-tap navigation to Pandal directory.
  - 🔊 **Festive Dhak Sound Toggle**: Compact icon button.
  - 👤 **User Profile / Login Button**: Quick avatar or login action.
- **Sticky Blur**: Compact height ($\le 56\text{px}$) with golden bottom accent and backdrop-filter blur.

### 3. 🪔 Mobile-First Hero (`Hero.tsx`)
- Large Bengali title:
  > **শারদীয়ার রঙে,**
  > **প্যান্ডেলের টানে**
- Vertically stacked full-width touch buttons:
  - 🪔 **প্যান্ডেল ঘুরে দেখুন**
  - ❤️ **আপনার পছন্দে ভোট দিন**
- High-contrast live stats row.

### 4. 🌺 Horizontally Swipeable Category Pills (`Category Tabs`)
- Single-row swipe with hidden scrollbars (`.hide-scrollbar`):
  - **সব**, **ট্রেন্ডিং**, **সেরা**, **থিম**, **সাবেকিয়ানা**, **আলোকসজ্জা**, **সাজসজ্জা**, **ভাবনা**, **পুরস্কারপ্রাপ্ত**
- Zero unsightly wrapping into multi-rows on 320px–430px screens.

### 5. 🎴 Mobile Discovery Pandal Cards (`PandalCard.tsx`)
- High-resolution rounded image with trending/featured pill badges.
- Clear title, location, and real vote count.
- Touch-friendly action buttons: **বিস্তারিত দেখুন** & **❤️ ভোট দিন** (with green **❤️ ভোট দেওয়া হয়েছে** state).

### 6. 📱 Pandal Details Mobile Experience (`PandalDetailsPage.tsx`)
- Top hero with overlay floating Back (←) and Share (↗️) circular buttons.
- Touch-swipeable photo gallery with Bengali image counter (**১ / ৮**).
- Fullscreen tap lightbox.
- Sticky bottom voting CTA bar: **❤️ এই পুজোকে ভোট দিন** positioned directly above the bottom nav.

### 7. 🏆 Mobile Leaderboard (`Leaderboard.tsx`)
- Top 3 Podium stacked cleanly with 🥇, 🥈, 🥉 cards.
- Ranks 4+ formatted as lightweight mobile cards with rank badge, thumbnail, vote tally, and voting button.

### 8. 📍 Smart Nearby Pandals (`NearbySection.tsx`)
- Explicit location permission trigger: **কাছাকাছি পুজো খুঁজুন**.
- Real distance calculation in Bengali (e.g., **৮৫০ মি দূরে** or **২.৪ কিমি দূরে**).

---

## 🛠️ Verification & Build Status

```bash
> pujo-2026@1.0.0 build
> tsc -b && vite build

✓ 1677 modules transformed.
dist/index.html                   1.68 kB │ gzip:   0.89 kB
dist/assets/index-DcukdTqU.css   27.33 kB │ gzip:   6.14 kB
dist/assets/index-DfByl4I_.js   785.55 kB │ gzip: 192.48 kB
✓ built in 26.74s
```
- **Exit Code**: `0` (Zero compilation or bundling errors).

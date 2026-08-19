import React, { useState, useRef } from 'react';
import { Pandal, CategoryId, ZoneId, CrowdLevel } from '../../types';
import { databaseService } from '../../services/databaseService';
import { uploadPandalImage, validateImageFile } from '../../services/imageStorageService';
import {
  Save,
  ArrowLeft,
  Image as ImageIcon,
  MapPin,
  Sparkles,
  Flame,
  UploadCloud,
  Trash2,
  Star,
  ArrowLeft as ArrowLeftIcon,
  ArrowRight as ArrowRightIcon,
  ExternalLink,
  Building,
  CheckCircle2,
  AlertCircle,
  Compass
} from 'lucide-react';

interface AdminPandalFormProps {
  currentAdminId: string;
  initialPandal?: Pandal | null;
  onSaveSuccess: (msg: string) => void;
  onCancel: () => void;
}

// Preset Authentic Durga Puja Images for Quick Selector
const PRESET_PUJO_IMAGES = [
  { url: '/pandals/sreebhumi.jpg', title: 'স্বর্ণাভ তিরুপতি মন্দির (শ্রীভূমি)' },
  { url: '/pandals/santosh-mitra.jpg', title: 'ডিজিটাল থ্রি-ডি লাইট শো (লেবুতলা)' },
  { url: '/pandals/ekdalia.jpg', title: 'সনাতন সাবেকিয়ানা একচালা (একডালিয়া)' },
  { url: '/pandals/suruchi.jpg', title: 'টেরাকোটা ও গ্রামীণ শিল্প (সুরুচি)' },
  { url: '/pandals/deshapriya.jpg', title: 'শ্বেতশুভ্র রাজকীয় প্রাসাদ (দেশপ্রিয়)' },
  { url: '/pandals/behala-nutan.jpg', title: 'আধুনিক ভাস্কর্য ও ইনস্টলেশন (বেহালা)' }
];

export const AdminPandalForm: React.FC<AdminPandalFormProps> = ({
  currentAdminId,
  initialPandal,
  onSaveSuccess,
  onCancel
}) => {
  const isEditing = Boolean(initialPandal);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form states - Basic Info
  const [name, setName] = useState(initialPandal?.name || '');
  const [englishName, setEnglishName] = useState(initialPandal?.englishName || '');
  const [zone, setZone] = useState<ZoneId>(initialPandal?.zone || 'north');
  const [zoneName, setZoneName] = useState(initialPandal?.zoneName || 'উত্তর কলকাতা');
  const [category, setCategory] = useState<CategoryId>(initialPandal?.category || 'best_theme');
  const [categoryName, setCategoryName] = useState(initialPandal?.categoryName || 'সেরা থিম');
  const [theme, setTheme] = useState(initialPandal?.theme || '');
  const [story, setStory] = useState(initialPandal?.story || '');
  const [description, setDescription] = useState(initialPandal?.description || '');
  const [concept, setConcept] = useState(initialPandal?.concept || '');
  const [inspiration, setInspiration] = useState(initialPandal?.inspiration || '');
  const [committee, setCommittee] = useState(initialPandal?.committee || '');
  const [establishedYear, setEstablishedYear] = useState(initialPandal?.establishedYear || 1980);

  // Location States
  const [address, setAddress] = useState(initialPandal?.address || (initialPandal?.area ? `${initialPandal.area}, কলকাতা, পশ্চিমবঙ্গ` : ''));
  const [area, setArea] = useState(initialPandal?.area || '');
  const [city, setCity] = useState(initialPandal?.city || 'কলকাতা');
  const [state, setState] = useState(initialPandal?.state || 'পশ্চিমবঙ্গ');
  const [lat, setLat] = useState<string | number>(initialPandal?.coordinates?.lat ?? 22.5726);
  const [lng, setLng] = useState<string | number>(initialPandal?.coordinates?.lng ?? 88.3639);
  const [googleMapsUrl, setGoogleMapsUrl] = useState(initialPandal?.googleMapsUrl || '');

  // Visiting info
  const [nearestMetro, setNearestMetro] = useState(initialPandal?.visitingInfo?.nearestMetro || '');
  const [landmark, setLandmark] = useState(initialPandal?.visitingInfo?.landmark || '');
  const [bestTimeToVisit, setBestTimeToVisit] = useState(initialPandal?.visitingInfo?.bestTimeToVisit || 'সন্ধ্যা ৬টা থেকে রাত ১২টা');
  const [crowdLevel, setCrowdLevel] = useState<CrowdLevel>(initialPandal?.visitingInfo?.crowdLevel || 'মাঝারি ভিড়');
  const [entryFee, setEntryFee] = useState(initialPandal?.visitingInfo?.entryFee || 'বিনামূল্যে');
  const [wheelchairAccessible, setWheelchairAccessible] = useState(initialPandal?.visitingInfo?.wheelchairAccessible ?? true);
  const [vipPassAvailable, setVipPassAvailable] = useState(initialPandal?.visitingInfo?.vipPassAvailable ?? false);

  // Images & Gallery states
  const [coverImage, setCoverImage] = useState<string>(initialPandal?.heroImage || '/pandals/sreebhumi.jpg');
  const [galleryImages, setGalleryImages] = useState<string[]>(
    initialPandal?.images && initialPandal.images.length > 0
      ? initialPandal.images
      : initialPandal?.heroImage
      ? [initialPandal.heroImage]
      : ['/pandals/sreebhumi.jpg']
  );

  // Upload States
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadMessage, setUploadMessage] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);

  // Status Toggles
  const [featured, setFeatured] = useState(initialPandal?.featured ?? false);
  const [trending, setTrending] = useState(initialPandal?.trending ?? false);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Zone Name auto mapping
  const handleZoneChange = (z: ZoneId) => {
    setZone(z);
    const map: Record<ZoneId, string> = {
      all: 'সমগ্র কলকাতা',
      north: 'উত্তর কলকাতা',
      south: 'দক্ষিণ কলকাতা',
      central: 'মধ্য কলকাতা',
      saltlake: 'সল্টলেক ও ইএম বাইপাস',
      howrah: 'হাওড়া ও শহরতলি'
    };
    setZoneName(map[z] || 'কলকাতা');
  };

  // Category Name auto mapping
  const handleCategoryChange = (c: CategoryId) => {
    setCategory(c);
    const map: Record<CategoryId, string> = {
      all: 'সকল প্যান্ডেল',
      trending: 'এখন ট্রেন্ডিং',
      best_overall: 'সেরার সেরা',
      best_theme: 'সেরা থিম',
      best_traditional: 'সেরা সাবেকিয়ানা',
      best_lighting: 'সেরা আলোকসজ্জা',
      best_decor: 'সেরা সাজসজ্জা',
      best_concept: 'সেরা ভাবনা',
      award_winner: 'পুরস্কারপ্রাপ্ত'
    };
    setCategoryName(map[c] || 'সেরা থিম');
  };

  // Multiple Image Files Upload Handler
  const handleFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setUploadProgress(10);
    setUploadMessage('ছবি আপলোড হচ্ছে...');
    setErrorMessage('');

    const newUploadedUrls: string[] = [];
    const total = files.length;

    for (let i = 0; i < total; i++) {
      const file = files[i];
      const validation = validateImageFile(file);
      if (!validation.valid) {
        setErrorMessage(validation.error || 'ফাইলের ফরম্যাট সঠিক নয়।');
        continue;
      }

      const result = await uploadPandalImage(
        file,
        initialPandal?.id || name || 'pandal',
        (pct) => setUploadProgress(Math.round(((i + pct / 100) / total) * 100))
      );

      if (result.success && result.url) {
        newUploadedUrls.push(result.url);
      } else if (result.error) {
        setErrorMessage(result.error);
      }
    }

    if (newUploadedUrls.length > 0) {
      setGalleryImages((prev) => {
        const combined = [...prev, ...newUploadedUrls];
        // If cover image is default or missing, set first new image as cover
        if (!coverImage || coverImage === '/pandals/sreebhumi.jpg') {
          setCoverImage(newUploadedUrls[0]);
        }
        return combined;
      });

      setUploadProgress(100);
      setUploadMessage('ছবি সফলভাবে আপলোড হয়েছে।');
      setTimeout(() => {
        setUploadMessage('');
        setIsUploading(false);
      }, 2500);
    } else {
      setIsUploading(false);
    }
  };

  // Drag & Drop Handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files) {
      handleFilesSelected(e.dataTransfer.files);
    }
  };

  // Set Cover Image
  const handleSetCoverImage = (imgUrl: string) => {
    setCoverImage(imgUrl);
  };

  // Remove Gallery Image
  const handleRemoveImage = (indexToRemove: number) => {
    const targetUrl = galleryImages[indexToRemove];
    const updated = galleryImages.filter((_, idx) => idx !== indexToRemove);
    setGalleryImages(updated);

    // If removed image was the cover image, set next available image as cover
    if (coverImage === targetUrl) {
      setCoverImage(updated.length > 0 ? updated[0] : '/pandals/sreebhumi.jpg');
    }
  };

  // Reorder Gallery Images
  const handleMoveImage = (index: number, direction: 'left' | 'right') => {
    const newImages = [...galleryImages];
    const targetIndex = direction === 'left' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newImages.length) return;

    const temp = newImages[index];
    newImages[index] = newImages[targetIndex];
    newImages[targetIndex] = temp;
    setGalleryImages(newImages);
  };

  // Check valid coordinates
  const parsedLat = parseFloat(lat.toString());
  const parsedLng = parseFloat(lng.toString());
  const isValidCoordinates =
    !isNaN(parsedLat) &&
    !isNaN(parsedLng) &&
    parsedLat >= -90 &&
    parsedLat <= 90 &&
    parsedLng >= -180 &&
    parsedLng <= 180;

  // Form Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim() || !area.trim() || !theme.trim()) {
      setErrorMessage('অনুগ্রহ করে প্যান্ডেলের নাম, এলাকা এবং থিম পূরণ করুন।');
      return;
    }

    if (galleryImages.length === 0) {
      setErrorMessage('অনুগ্রহ করে অন্তত একটি প্যান্ডেলের ছবি আপলোড করুন।');
      return;
    }

    setIsLoading(true);

    const activeCover = coverImage || galleryImages[0] || '/pandals/sreebhumi.jpg';

    // Auto compute Google Maps directions URL if not custom
    const calculatedMapsUrl =
      googleMapsUrl.trim() ||
      `https://www.google.com/maps/dir/?api=1&destination=${parsedLat},${parsedLng}`;

    const payload: Partial<Pandal> = {
      name: name.trim(),
      englishName: englishName.trim() || name.trim(),
      zone,
      zoneName,
      area: area.trim(),
      address: address.trim() || `${area.trim()}, ${city.trim()}, ${state.trim()}`,
      city: city.trim() || 'কলকাতা',
      state: state.trim() || 'পশ্চিমবঙ্গ',
      googleMapsUrl: calculatedMapsUrl,
      category,
      categoryName,
      theme: theme.trim(),
      story: story.trim() || `${theme.trim()} থিমের উপর নির্মিত অপূর্ব দুর্গোৎসব মণ্ডপ।`,
      description: description.trim() || `${name.trim()} প্রতি বছর তাদের অনবদ্য শিল্পশৈলী দিয়ে দর্শকদের মুগ্ধ করে।`,
      concept: concept.trim(),
      inspiration: inspiration.trim(),
      committee: committee.trim() || `${name.trim()} পুজো কমিটি`,
      establishedYear: Number(establishedYear) || 2026,
      heroImage: activeCover,
      images: galleryImages,
      coordinates: {
        lat: parsedLat,
        lng: parsedLng
      },
      visitingInfo: {
        nearestMetro: nearestMetro.trim() || 'নিকটবর্তী মেট্রো স্টেশন',
        landmark: landmark.trim() || area.trim(),
        bestTimeToVisit: bestTimeToVisit.trim() || 'সন্ধ্যা ৬টা থেকে রাত ১২টা',
        crowdLevel,
        entryFee: entryFee.trim() || 'বিনামূল্যে',
        wheelchairAccessible,
        vipPassAvailable
      },
      featured,
      trending
    };

    try {
      if (isEditing && initialPandal) {
        const res = await databaseService.updatePandal(initialPandal.id, payload, currentAdminId);
        if (res.success) {
          onSaveSuccess(res.message);
        } else {
          setErrorMessage(res.message);
        }
      } else {
        const res = await databaseService.addPandal(payload, currentAdminId);
        if (res.success) {
          onSaveSuccess(res.message);
        } else {
          setErrorMessage(res.message);
        }
      }
    } catch {
      setErrorMessage('ডাটাবেজে তথ্য সংরক্ষণ করতে সমস্যা হয়েছে।');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '880px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button
            onClick={onCancel}
            style={{
              background: 'var(--color-cream-muted)',
              border: '1px solid var(--color-cream-border)',
              borderRadius: 'var(--radius-md)',
              padding: '0.5rem',
              cursor: 'pointer'
            }}
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="font-bengali-title" style={{ fontSize: '1.8rem', color: 'var(--color-burgundy)' }}>
              {isEditing ? `সম্পাদনা: ${initialPandal?.name}` : '➕ নতুন পুজো প্যান্ডেল যোগ করুন'}
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              প্যান্ডেলের ছবি, গ্যালারি ও পূর্ণাঙ্গ লোকেশন বিবরণী পূরণ করে ডাটাবেজে সংরক্ষণ করুন
            </p>
          </div>
        </div>
      </div>

      {/* Error Banner */}
      {errorMessage && (
        <div
          style={{
            background: '#FFEBEE',
            border: '1.5px solid #EF5350',
            color: '#C62828',
            padding: '0.85rem 1.15rem',
            borderRadius: 'var(--radius-md)',
            fontWeight: 600,
            fontSize: '0.95rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          <AlertCircle size={18} />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Main Form */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
        {/* Section 1: Basic Info */}
        <div
          style={{
            background: '#FFF',
            border: '1.5px solid var(--color-cream-border)',
            borderRadius: 'var(--radius-xl)',
            padding: '1.75rem',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--color-cream-muted)', paddingBottom: '0.75rem' }}>
            <Building size={18} color="var(--color-crimson)" />
            <h3 className="font-bengali-title" style={{ fontSize: '1.25rem', color: 'var(--color-burgundy)' }}>
              ১. মৌলিক তথ্য ও পরিচয়
            </h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
                প্যান্ডেলের নাম (বাংলা)*
              </label>
              <input
                id="input-pandal-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="যেমন: শ্রীভূমি স্পোর্টিং ক্লাব"
                required
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--color-cream-border)', outline: 'none' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
                ইংরেজি নাম (English Name)
              </label>
              <input
                id="input-pandal-eng-name"
                type="text"
                value={englishName}
                onChange={(e) => setEnglishName(e.target.value)}
                placeholder="e.g. Sreebhumi Sporting Club"
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--color-cream-border)', outline: 'none' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
                অঞ্চল (Zone)*
              </label>
              <select
                value={zone}
                onChange={(e) => handleZoneChange(e.target.value as ZoneId)}
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--color-cream-border)', outline: 'none', background: '#FFF' }}
              >
                <option value="north">উত্তর কলকাতা</option>
                <option value="south">দক্ষিণ কলকাতা</option>
                <option value="central">মধ্য কলকাতা</option>
                <option value="saltlake">সল্টলেক ও ইএম বাইপাস</option>
                <option value="howrah">হাওড়া ও শহরতলি</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
                সুনির্দিষ্ট এলাকা (Area)*
              </label>
              <input
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="যেমন: লেক টাউন"
                required
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--color-cream-border)', outline: 'none' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
                বিভাগ (Category)*
              </label>
              <select
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value as CategoryId)}
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--color-cream-border)', outline: 'none', background: '#FFF' }}
              >
                <option value="best_theme">সেরা থিম</option>
                <option value="best_traditional">সেরা সাবেকিয়ানা</option>
                <option value="best_lighting">সেরা আলোকসজ্জা</option>
                <option value="best_decor">সেরা সাজসজ্জা</option>
                <option value="best_concept">সেরা ভাবনা</option>
                <option value="best_overall">সেরার সেরা</option>
                <option value="award_winner">পুরস্কারপ্রাপ্ত</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
              এবারের থিম (Theme)*
            </label>
            <input
              type="text"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              placeholder="যেমন: তিরুপতি বালাজি মহাতীর্থ ও স্বর্ণাভ আলোকসজ্জা"
              required
              style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--color-cream-border)', outline: 'none' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
              পুজোর গল্প ও প্রেক্ষাপট (Story)
            </label>
            <textarea
              rows={3}
              value={story}
              onChange={(e) => setStory(e.target.value)}
              placeholder="প্যান্ডেলের বিশদ গল্প ও প্রেক্ষাপট লিখুন..."
              style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--color-cream-border)', outline: 'none', fontFamily: 'inherit' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
                পুজো কমিটি (Puja Committee)
              </label>
              <input
                type="text"
                value={committee}
                onChange={(e) => setCommittee(e.target.value)}
                placeholder="যেমন: শ্রীভূমি স্পোর্টিং ক্লাব পূজা কমিটি"
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--color-cream-border)', outline: 'none' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
                প্রতিষ্ঠা সাল (Established Year)
              </label>
              <input
                type="number"
                value={establishedYear}
                onChange={(e) => setEstablishedYear(parseInt(e.target.value) || 2026)}
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--color-cream-border)', outline: 'none' }}
              />
            </div>
          </div>
        </div>

        {/* Section 2: Real Image Upload & Photo Gallery Management */}
        <div
          style={{
            background: '#FFF',
            border: '1.5px solid var(--color-cream-border)',
            borderRadius: 'var(--radius-xl)',
            padding: '1.75rem',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--color-cream-muted)', paddingBottom: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ImageIcon size={18} color="var(--color-crimson)" />
              <h3 className="font-bengali-title" style={{ fontSize: '1.25rem', color: 'var(--color-burgundy)' }}>
                📸 প্যান্ডেলের ছবি
              </h3>
            </div>
            <span style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
              মোট ছবি: {galleryImages.length} টি
            </span>
          </div>

          {/* Drag & Drop Upload Zone */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            style={{
              border: isDragOver ? '2px dashed var(--color-crimson)' : '2px dashed var(--color-gold)',
              borderRadius: 'var(--radius-lg)',
              background: isDragOver ? '#FFF8E1' : 'var(--color-cream-muted)',
              padding: '2rem 1.5rem',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s',
              position: 'relative'
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".jpg,.jpeg,.png,.webp"
              onChange={(e) => handleFilesSelected(e.target.files)}
              style={{ display: 'none' }}
            />

            <UploadCloud size={38} color="var(--color-crimson)" style={{ margin: '0 auto 0.75rem' }} />
            <div style={{ fontWeight: 800, color: 'var(--color-burgundy)', fontSize: '1.05rem', marginBottom: '0.25rem' }}>
              নতুন ছবি আপলোড করতে এখানে ক্লিক করুন বা ড্র্যাগ করে ড্রপ করুন
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
              সমর্থিত ফরম্যাট: JPG, JPEG, PNG, WebP (একসাথে একাধিক ছবি নির্বাচন সম্ভব, সর্বোচ্চ ১০ MB)
            </p>

            {/* Upload Progress & Feedback */}
            {isUploading && (
              <div style={{ marginTop: '1.25rem', width: '100%', maxWidth: '360px', margin: '1.25rem auto 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
                  <span>{uploadMessage || 'ছবি আপলোড হচ্ছে...'}</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div style={{ width: '100%', height: '7px', background: '#E0E0E0', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                  <div style={{ width: `${uploadProgress}%`, height: '100%', background: 'linear-gradient(90deg, #A81C28, #D4AF37)', transition: 'width 0.3s' }} />
                </div>
              </div>
            )}

            {uploadMessage && !isUploading && (
              <div style={{ marginTop: '0.75rem', color: '#2E7D32', fontWeight: 700, fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                <CheckCircle2 size={16} />
                <span>{uploadMessage}</span>
              </div>
            )}
          </div>

          {/* Uploaded Gallery Grid with Cover Image Selection & Reordering */}
          {galleryImages.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--color-burgundy)' }}>
                  আপলোডকৃত ছবি ও প্রধান ছবি (Cover Image) নির্বাচন:
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)' }}>
                  ★ চিহ্নিত ছবিটি প্রধান কভার ছবি হিসেবে প্রদর্শিত হবে
                </span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                  gap: '1rem'
                }}
              >
                {galleryImages.map((imgUrl, index) => {
                  const isCover = coverImage === imgUrl;
                  return (
                    <div
                      key={index}
                      style={{
                        background: '#FFF',
                        border: isCover ? '2.5px solid var(--color-gold)' : '1.5px solid var(--color-cream-border)',
                        borderRadius: 'var(--radius-md)',
                        overflow: 'hidden',
                        boxShadow: isCover ? 'var(--shadow-md)' : 'var(--shadow-sm)',
                        display: 'flex',
                        flexDirection: 'column',
                        position: 'relative'
                      }}
                    >
                      {/* Image Preview */}
                      <div style={{ position: 'relative', height: '120px', background: '#000' }}>
                        <img
                          src={imgUrl}
                          alt={`Pandal Image ${index + 1}`}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          loading="lazy"
                        />

                        {/* Cover Badge */}
                        {isCover && (
                          <div
                            style={{
                              position: 'absolute',
                              top: 6,
                              left: 6,
                              background: 'var(--color-gold)',
                              color: '#2A060C',
                              padding: '2px 8px',
                              borderRadius: 'var(--radius-full)',
                              fontSize: '0.72rem',
                              fontWeight: 900,
                              display: 'flex',
                              alignItems: 'center',
                              gap: '3px',
                              boxShadow: '0 2px 6px rgba(0,0,0,0.3)'
                            }}
                          >
                            <Star size={11} fill="#2A060C" />
                            <span>প্রধান ছবি</span>
                          </div>
                        )}
                      </div>

                      {/* Controls Row */}
                      <div
                        style={{
                          padding: '0.5rem',
                          background: 'var(--color-cream-muted)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.25rem'
                        }}
                      >
                        {/* Reorder Arrows */}
                        <div style={{ display: 'flex', gap: '2px' }}>
                          <button
                            type="button"
                            title="বামে সরান"
                            disabled={index === 0}
                            onClick={() => handleMoveImage(index, 'left')}
                            style={{
                              background: '#FFF',
                              border: '1px solid var(--color-cream-border)',
                              borderRadius: 'var(--radius-sm)',
                              padding: '3px',
                              cursor: index === 0 ? 'not-allowed' : 'pointer',
                              opacity: index === 0 ? 0.4 : 1
                            }}
                          >
                            <ArrowLeftIcon size={12} />
                          </button>

                          <button
                            type="button"
                            title="ডানে সরান"
                            disabled={index === galleryImages.length - 1}
                            onClick={() => handleMoveImage(index, 'right')}
                            style={{
                              background: '#FFF',
                              border: '1px solid var(--color-cream-border)',
                              borderRadius: 'var(--radius-sm)',
                              padding: '3px',
                              cursor: index === galleryImages.length - 1 ? 'not-allowed' : 'pointer',
                              opacity: index === galleryImages.length - 1 ? 0.4 : 1
                            }}
                          >
                            <ArrowRightIcon size={12} />
                          </button>
                        </div>

                        {/* Set as Cover Button */}
                        {!isCover ? (
                          <button
                            type="button"
                            onClick={() => handleSetCoverImage(imgUrl)}
                            style={{
                              background: '#FFF',
                              border: '1px solid var(--color-gold)',
                              color: 'var(--color-burgundy)',
                              borderRadius: 'var(--radius-sm)',
                              padding: '2px 6px',
                              fontSize: '0.72rem',
                              fontWeight: 700,
                              cursor: 'pointer'
                            }}
                          >
                            প্রধান ছবি করুন
                          </button>
                        ) : (
                          <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--color-burgundy)' }}>
                            ✓ নির্বাচিত
                          </span>
                        )}

                        {/* Delete Image */}
                        <button
                          type="button"
                          title="ছবি মুছুন"
                          onClick={() => handleRemoveImage(index)}
                          style={{
                            background: '#FFEBEE',
                            border: '1px solid #FFCDD2',
                            color: '#C62828',
                            borderRadius: 'var(--radius-sm)',
                            padding: '3px 5px',
                            cursor: 'pointer'
                          }}
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quick Preset Selector */}
          <div>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-text-secondary)', display: 'block', marginBottom: '0.5rem' }}>
              অথবা প্রিসেট শারদীয়া গ্যালারি থেকে ছবি যোগ করুন:
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: '0.5rem' }}>
              {PRESET_PUJO_IMAGES.map((img, idx) => {
                const isSelected = galleryImages.includes(img.url);
                return (
                  <div
                    key={idx}
                    onClick={() => {
                      if (!isSelected) {
                        setGalleryImages((prev) => [...prev, img.url]);
                        if (!coverImage || coverImage === '/pandals/sreebhumi.jpg') {
                          setCoverImage(img.url);
                        }
                      }
                    }}
                    style={{
                      cursor: 'pointer',
                      border: isSelected ? '2px solid var(--color-gold)' : '1px solid var(--color-cream-border)',
                      borderRadius: 'var(--radius-md)',
                      overflow: 'hidden',
                      position: 'relative'
                    }}
                  >
                    <img src={img.url} alt={img.title} style={{ width: '100%', height: '65px', objectFit: 'cover' }} />
                    {isSelected && (
                      <div style={{ position: 'absolute', top: 3, right: 3, background: 'var(--color-gold)', borderRadius: '50%', padding: '2px' }}>
                        <CheckCircle2 size={12} color="#FFF" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Section 3: Location Management (📍 প্যান্ডেলের ঠিকানা) */}
        <div
          style={{
            background: '#FFF',
            border: '1.5px solid var(--color-cream-border)',
            borderRadius: 'var(--radius-xl)',
            padding: '1.75rem',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--color-cream-muted)', paddingBottom: '0.75rem' }}>
            <MapPin size={18} color="var(--color-crimson)" />
            <h3 className="font-bengali-title" style={{ fontSize: '1.25rem', color: 'var(--color-burgundy)' }}>
              📍 প্যান্ডেলের ঠিকানা
            </h3>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
              পূর্ণাঙ্গ ঠিকানা (Address)*
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="যেমন: লেক টাউন, ভিআইপি রোড, কলকাতা, পশ্চিমবঙ্গ ৭০০০৮৯"
              required
              style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--color-cream-border)', outline: 'none' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
                শহর (City)
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="যেমন: কলকাতা"
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--color-cream-border)', outline: 'none' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
                রাজ্য (State)
              </label>
              <input
                type="text"
                value={state}
                onChange={(e) => setState(e.target.value)}
                placeholder="যেমন: পশ্চিমবঙ্গ"
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--color-cream-border)', outline: 'none' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
                গুগল ম্যাপস লিঙ্ক (Google Maps URL)
              </label>
              <input
                type="text"
                value={googleMapsUrl}
                onChange={(e) => setGoogleMapsUrl(e.target.value)}
                placeholder="https://maps.app.goo.gl/..."
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--color-cream-border)', outline: 'none' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
                অক্ষাংশ (Latitude)*
              </label>
              <input
                type="number"
                step="any"
                value={lat}
                onChange={(e) => setLat(e.target.value)}
                placeholder="যেমন: 22.6048"
                required
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--color-cream-border)', outline: 'none' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
                দ্রাঘিমাংশ (Longitude)*
              </label>
              <input
                type="number"
                step="any"
                value={lng}
                onChange={(e) => setLng(e.target.value)}
                placeholder="যেমন: 88.4000"
                required
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--color-cream-border)', outline: 'none' }}
              />
            </div>
          </div>

          {/* Section 4: Location Map Preview (📍 লোকেশন প্রিভিউ) */}
          <div
            style={{
              background: 'var(--color-cream-muted)',
              border: '1.5px solid var(--color-cream-border)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.25rem',
              marginTop: '0.5rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Compass size={16} color="var(--color-crimson)" />
                <span style={{ fontWeight: 800, color: 'var(--color-burgundy)', fontSize: '0.95rem' }}>
                  📍 লোকেশন প্রিভিউ
                </span>
              </div>

              {isValidCoordinates && (
                <a
                  href={`https://www.google.com/maps?q=${parsedLat},${parsedLng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.82rem',
                    color: 'var(--color-crimson)',
                    fontWeight: 700,
                    textDecoration: 'none'
                  }}
                >
                  <span>গুগল ম্যাপসে অবস্থান যাচাই করুন</span>
                  <ExternalLink size={13} />
                </a>
              )}
            </div>

            {isValidCoordinates ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div
                  style={{
                    height: '160px',
                    width: '100%',
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    border: '1px solid var(--color-cream-border)',
                    position: 'relative'
                  }}
                >
                  <iframe
                    title="Location Preview Map"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    scrolling="no"
                    marginHeight={0}
                    marginWidth={0}
                    src={`https://www.openstreetmap.org/export/embed.html?bbox=${parsedLng - 0.008}%2C${parsedLat - 0.006}%2C${parsedLng + 0.008}%2C${parsedLat + 0.006}&layer=mapnik&marker=${parsedLat}%2C${parsedLng}`}
                    style={{ border: 0 }}
                  />
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                  <span>📍 অক্ষাংশ: <strong>{parsedLat}</strong></span>
                  <span>📍 দ্রাঘিমাংশ: <strong>{parsedLng}</strong></span>
                  <span>🏠 {address || area}</span>
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                ⚠️ সঠিক অক্ষাংশ ও দ্রাঘিমাংশ দিলে এখানে লোকেশন প্রিভিউ প্রদর্শিত হবে।
              </div>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '0.5rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
                নিকটবর্তী মেট্রো স্টেশন
              </label>
              <input
                type="text"
                value={nearestMetro}
                onChange={(e) => setNearestMetro(e.target.value)}
                placeholder="যেমন: বেলগাছিয়া মেট্রো"
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--color-cream-border)', outline: 'none' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
                ল্যান্ডমার্ক
              </label>
              <input
                type="text"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                placeholder="যেমন: ক্লক টাওয়ারের বিপরীতে"
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--color-cream-border)', outline: 'none' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
                ভিড়ের পূর্বাভাস
              </label>
              <select
                value={crowdLevel}
                onChange={(e) => setCrowdLevel(e.target.value as CrowdLevel)}
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--color-cream-border)', outline: 'none', background: '#FFF' }}
              >
                <option value="স্বাভাবিক">স্বাভাবিক</option>
                <option value="মাঝারি ভিড়">মাঝারি ভিড়</option>
                <option value="প্রচণ্ড ভিড়">প্রচণ্ড ভিড়</option>
                <option value="তুঙ্গে ভিড়">তুঙ্গে ভিড়</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 5: Status Toggles */}
        <div
          style={{
            background: '#FFF',
            border: '1.5px solid var(--color-cream-border)',
            borderRadius: 'var(--radius-xl)',
            padding: '1.5rem 1.75rem',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            gap: '2rem',
            flexWrap: 'wrap'
          }}
        >
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: 700, color: 'var(--color-burgundy)' }}>
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              style={{ width: '18px', height: '18px', accentColor: 'var(--color-gold)' }}
            />
            <Sparkles size={16} color="#B8860B" />
            <span>ফিচার্ড মণ্ডপ (Featured Status)</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: 700, color: 'var(--color-burgundy)' }}>
            <input
              type="checkbox"
              checked={trending}
              onChange={(e) => setTrending(e.target.checked)}
              style={{ width: '18px', height: '18px', accentColor: 'var(--color-crimson)' }}
            />
            <Flame size={16} color="#D84315" />
            <span>ট্রেন্ডিং মণ্ডপ (Trending Status)</span>
          </label>
        </div>

        {/* Submit and Cancel Row */}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
          <button
            type="button"
            onClick={onCancel}
            style={{
              background: 'var(--color-cream-muted)',
              border: '1.5px solid var(--color-cream-border)',
              color: 'var(--color-text-primary)',
              padding: '0.85rem 1.75rem',
              borderRadius: 'var(--radius-md)',
              fontWeight: 700,
              fontSize: '1rem',
              cursor: 'pointer'
            }}
          >
            বাতিল
          </button>

          <button
            id="btn-admin-submit-pandal"
            type="submit"
            disabled={isLoading || isUploading}
            className="btn-hero-primary"
            style={{ display: 'inline-flex', padding: '0.85rem 2rem', fontSize: '1.05rem' }}
          >
            <Save size={18} />
            <span>{isLoading ? 'সংরক্ষণ হচ্ছে...' : isEditing ? 'পরিবর্তন সংরক্ষণ করুন' : 'প্যান্ডেল যোগ করুন'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

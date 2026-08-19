import { supabase, isSupabaseConfigured } from './supabaseClient';

const STORAGE_BUCKET = 'pandal-images';
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10MB
const ACCEPTED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
const ACCEPTED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'];

export interface UploadResult {
  success: boolean;
  url?: string;
  filename?: string;
  error?: string;
}

export interface ImageOptimizationOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
}

// 1. Validate Image File
export function validateImageFile(file: File): { valid: boolean; error?: string } {
  if (!file) {
    return { valid: false, error: 'কোনো ফাইল নির্বাচন করা হয়নি।' };
  }

  const ext = '.' + file.name.split('.').pop()?.toLowerCase();
  const isExtensionValid = ACCEPTED_EXTENSIONS.includes(ext);
  const isMimeValid = ACCEPTED_MIME_TYPES.includes(file.type.toLowerCase()) || isExtensionValid;

  if (!isMimeValid) {
    return {
      valid: false,
      error: `অনুপযুক্ত ফাইল ফরম্যাট (${ext || file.type})। শুধুমাত্র JPG, JPEG, PNG, বা WebP ফাইল গ্রহণযোগ্য।`
    };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
    return {
      valid: false,
      error: `ফাইলের আকার (${sizeMb} MB) অতিরিক্ত বড়। অনুগ্রহ করে ১০ MB এর নিচের ছবি দিন।`
    };
  }

  return { valid: true };
}

// 2. Client-side Image Optimization & Compression (Browser Canvas)
export async function optimizeImage(
  file: File,
  options: ImageOptimizationOptions = { maxWidth: 1600, maxHeight: 1600, quality: 0.85 }
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const maxWidth = options.maxWidth || 1600;
        const maxHeight = options.maxHeight || 1600;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(file); // Fallback to raw file if canvas context unavailable
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        // Convert to WebP or fallback to JPEG
        const outputMime = 'image/webp';
        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(blob);
            } else {
              canvas.toBlob(
                (fallbackBlob) => {
                  resolve(fallbackBlob || file);
                },
                'image/jpeg',
                options.quality || 0.85
              );
            }
          },
          outputMime,
          options.quality || 0.85
        );
      };
      img.onerror = () => resolve(file);
    };
    reader.onerror = () => resolve(file);
  });
}

// 3. Convert Blob to Data URL for Local Offline Storage Fallback
export function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

// 4. Main Upload Function (Supabase Storage with Local Fallback)
export async function uploadPandalImage(
  file: File,
  pandalId: string = 'new',
  onProgress?: (percent: number) => void
): Promise<UploadResult> {
  const validation = validateImageFile(file);
  if (!validation.valid) {
    return { success: false, error: validation.error };
  }

  if (onProgress) onProgress(20);

  try {
    // 1. Optimize Image
    const optimizedBlob = await optimizeImage(file);
    if (onProgress) onProgress(50);

    const safePandalId = pandalId.replace(/[^a-zA-Z0-9_-]/g, '_');
    const timestamp = Date.now();
    const randomHex = Math.random().toString(36).substring(2, 7);
    const fileName = `pandals/${safePandalId}_${timestamp}_${randomHex}.webp`;

    // 2. Upload to Supabase Storage if configured
    if (isSupabaseConfigured() && supabase) {
      try {
        const { data, error } = await supabase.storage
          .from(STORAGE_BUCKET)
          .upload(fileName, optimizedBlob, {
            contentType: 'image/webp',
            cacheControl: '3600',
            upsert: true
          });

        if (onProgress) onProgress(85);

        if (error) {
          console.warn('Supabase storage upload failed, using local storage fallback', error);
        } else if (data) {
          const { data: publicUrlData } = supabase.storage
            .from(STORAGE_BUCKET)
            .getPublicUrl(fileName);

          if (onProgress) onProgress(100);
          return {
            success: true,
            url: publicUrlData.publicUrl,
            filename: fileName
          };
        }
      } catch (err) {
        console.warn('Supabase storage error, switching to persistent local storage', err);
      }
    }

    // 3. Fallback to Local Persistent Data URL
    const dataUrl = await blobToDataUrl(optimizedBlob);
    if (onProgress) onProgress(100);

    return {
      success: true,
      url: dataUrl,
      filename: file.name
    };
  } catch (e: any) {
    console.error('Image upload failed', e);
    return {
      success: false,
      error: 'ছবি আপলোড করতে ব্যর্থ হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।'
    };
  }
}

// 5. Delete Image Function
export async function deletePandalImage(imageUrl: string): Promise<boolean> {
  if (!imageUrl) return false;

  // If URL belongs to Supabase Storage
  if (isSupabaseConfigured() && supabase && imageUrl.includes(STORAGE_BUCKET)) {
    try {
      const parts = imageUrl.split(`/${STORAGE_BUCKET}/`);
      if (parts.length > 1) {
        const filePath = parts[1].split('?')[0];
        await supabase.storage.from(STORAGE_BUCKET).remove([filePath]);
        return true;
      }
    } catch (e) {
      console.warn('Error deleting image from Supabase storage', e);
    }
  }

  return true;
}

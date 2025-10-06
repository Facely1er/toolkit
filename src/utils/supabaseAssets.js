 // src/utils/supabaseAssets.js
// Utility functions for handling Supabase storage and assets
import { getOptimizedImageUrl, getResponsiveImageUrls } from './imageOptimizer';

// Default app assets configuration
const appAssets = {
  images: {
    logo: '/images/cybercorrect-logo.png',
    hero: '/images/hero-security.jpg',
    dashboard: '/images/dashboard-preview.png',
    team: '/images/team-collaboration.jpg'
  },
  documents: {
    userGuide: '/docs/user-guide.pdf',
    whitepaper: '/docs/cybersecurity-whitepaper.pdf',
    compliance: '/docs/compliance-checklist.pdf'
  },
  icons: {
    shield: '/icons/shield.svg',
    lock: '/icons/lock.svg',
    chart: '/icons/chart.svg'
  }
};

// Get storage URL for Supabase assets
export const getStorageUrl = (path, bucket = 'assets') => {
  if (!path) return '';
  
  // Use environment variables to construct the full Supabase storage URL
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  if (!supabaseUrl) {
    console.warn('VITE_SUPABASE_URL not found, using placeholder path');
    return `/assets/${path}`;
  }
  
  // Return the full Supabase storage URL
  return `${supabaseUrl}/storage/v1/object/public/app-assets/${path}`;
};

// Get asset URL from predefined assets
const getAssetUrl = (category, asset) => {
  if (!appAssets[category] || !appAssets[category][asset]) {
    console.warn(`Asset not found: ${category}.${asset}`);
    return '';
  }
  return appAssets[category][asset];
};

// Enhanced get storage URL with optimization
export const getOptimizedStorageUrl = (path, bucket = 'assets', options = {}) => {
  const originalUrl = getStorageUrl(path, bucket);
  return getOptimizedImageUrl(originalUrl, options);
};

// Get responsive image URLs
export const getResponsiveStorageUrls = (path, bucket = 'assets') => {
  const originalUrl = getStorageUrl(path, bucket);
  return getResponsiveImageUrls(originalUrl);
};

// Get public URL for Supabase storage (when configured)
const getPublicUrl = (bucket, path) => {
  if (!bucket || !path) return '';
  
  // This would be implemented when Supabase storage is configured
  // const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  // return data.publicUrl;
  
  return `/storage/${bucket}/${path}`;
};

// Upload file to Supabase storage (placeholder)
const uploadFile = async (bucket, path, file) => {
  console.warn('Upload functionality not yet implemented');
  
  // This would be implemented when Supabase storage is configured
  // const { data, error } = await supabase.storage
  //   .from(bucket)
  //   .upload(path, file);
  
  return { data: null, error: 'Not implemented' };
};

// Delete file from Supabase storage (placeholder)
const deleteFile = async (bucket, path) => {
  console.warn('Delete functionality not yet implemented');
  
  // This would be implemented when Supabase storage is configured
  // const { error } = await supabase.storage
  //   .from(bucket)
  //   .remove([path]);
  
  return { error: 'Not implemented' };
};

// List files in a storage bucket (placeholder)
const listFiles = async (bucket, folder = '') => {
  console.warn('List files functionality not yet implemented');
  
  // This would be implemented when Supabase storage is configured
  // const { data, error } = await supabase.storage
  //   .from(bucket)
  //   .list(folder);
  
  return { data: [], error: 'Not implemented' };
};

// Check if file exists in storage
const fileExists = async (bucket, path) => {
  console.warn('File exists check not yet implemented');
  
  // This would be implemented when Supabase storage is configured
  // const { data, error } = await supabase.storage
  //   .from(bucket)
  //   .list(dirname(path), {
  //     search: basename(path)
  //   });
  
  return false;
};


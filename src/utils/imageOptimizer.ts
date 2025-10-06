// Image optimization utilities for Supabase Storage

export interface ImageOptimizationOptions {
  width?: number;
  height?: number;
  quality?: number;
  format?: 'webp' | 'jpeg' | 'png';
}

/**
 * Generates an optimized image URL using Supabase's image transformation
 * @param originalUrl - The original Supabase storage URL
 * @param options - Optimization parameters
 * @returns Optimized image URL
 */
export const getOptimizedImageUrl = (
  originalUrl: string, 
  options: ImageOptimizationOptions = {}
): string => {
  if (!originalUrl || !originalUrl.includes('supabase.co/storage/v1/object/public/')) {
    return originalUrl;
  }

  const { width, height, quality = 80, format = 'webp' } = options;
  
  // Add transformation parameters
  const url = new URL(originalUrl);
  const searchParams = new URLSearchParams();
  
  if (width) searchParams.append('width', width.toString());
  if (height) searchParams.append('height', height.toString());
  searchParams.append('quality', quality.toString());
  searchParams.append('format', format);
  
  // Supabase uses the transform query parameter
  url.searchParams.set('t', searchParams.toString());
  
  return url.toString();
};

/**
 * Generates responsive image URLs for different screen sizes
 * @param originalUrl - The original Supabase storage URL
 * @returns Object with URLs for different breakpoints
 */
export const getResponsiveImageUrls = (originalUrl: string) => {
  return {
    mobile: getOptimizedImageUrl(originalUrl, { width: 640, quality: 75 }),
    tablet: getOptimizedImageUrl(originalUrl, { width: 1024, quality: 80 }),
    desktop: getOptimizedImageUrl(originalUrl, { width: 1920, quality: 85 }),
    thumbnail: getOptimizedImageUrl(originalUrl, { width: 300, height: 200, quality: 70 })
  };
};

/**
 * Creates a picture element with responsive sources
 * @param originalUrl - The original image URL
 * @param alt - Alt text for the image
 * @param className - CSS classes to apply
 * @returns HTML picture element string
 */
export const createResponsivePicture = (
  originalUrl: string, 
  alt: string, 
  className?: string
): string => {
  const urls = getResponsiveImageUrls(originalUrl);
  
  return `
    <picture class="${className || ''}">
      <source media="(max-width: 640px)" srcset="${urls.mobile}">
      <source media="(max-width: 1024px)" srcset="${urls.tablet}">
      <source media="(min-width: 1025px)" srcset="${urls.desktop}">
      <img src="${urls.desktop}" alt="${alt}" loading="lazy" />
    </picture>
  `;
};
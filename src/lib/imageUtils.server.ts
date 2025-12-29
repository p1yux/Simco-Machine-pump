/**
 * Server-side utility functions for loading images for PDF generation
 * This version works in Node.js environment (API routes)
 */

/**
 * Extract Firebase Storage path from full URL
 * @param {string} firebaseUrl - Full Firebase Storage URL
 * @returns {string|null} - Storage path or null if not a Firebase URL
 */
export function extractFirebaseStoragePath(firebaseUrl) {
  if (!firebaseUrl || typeof firebaseUrl !== 'string') return null;
  
  try {
    console.log('Extracting path from URL:', firebaseUrl);
    
    // Check if it's a Firebase Storage URL
    if (!firebaseUrl.includes('firebasestorage.googleapis.com')) {
      console.log('Not a Firebase Storage URL');
      return null;
    }
    
    // Extract path from Firebase Storage URL
    const url = new URL(firebaseUrl);
    
    // Look for the pattern /o/encoded_path
    const pathMatch = url.pathname.match(/\/o\/(.+)$/);
    
    if (pathMatch && pathMatch[1]) {
      // Decode the path (Firebase encodes slashes as %2F)
      const decodedPath = decodeURIComponent(pathMatch[1]);
      console.log('Decoded Firebase path:', decodedPath);
      return decodedPath;
    }
    
    return null;
  } catch (error) {
    console.error('Error extracting Firebase path:', error);
    return null;
  }
}

/**
 * Load image from Firebase Storage URL using direct HTTP request (server-side)
 * @param {string} imageUrl - Firebase Storage URL with token
 * @returns {Promise<string|null>} - Base64 data URL or null if failed
 */
export async function loadImageAsBase64Server(imageUrl) {
  if (!imageUrl) {
    console.log('No image URL provided');
    return null;
  }
  
  try {
    console.log('Loading image from URL (server-side):', imageUrl);
    
    // For Firebase Storage URLs, we can fetch directly with the token in the URL
    // The token is already in the URL, so we don't need additional auth
    const response = await fetch(imageUrl, {
      method: 'GET',
      headers: {
        'Accept': 'image/*',
      },
    });
    
    if (!response.ok) {
      console.error('Failed to fetch image:', response.status, response.statusText);
      return null;
    }
    
    // Get the image as array buffer
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    // Determine image type from content-type header
    const contentType = response.headers.get('content-type') || 'image/jpeg';
    console.log('Image content type:', contentType);
    
    // Convert to base64 data URL
    const base64 = buffer.toString('base64');
    const dataUrl = `data:${contentType};base64,${base64}`;
    
    console.log('Successfully loaded image (server-side), size:', buffer.length);
    return dataUrl;
    
  } catch (error) {
    console.error('Error loading image (server-side):', error.message);
    return null;
  }
}

/**
 * Load multiple images and convert to base64 (server-side)
 * @param {string[]} imageUrls - Array of image URLs
 * @returns {Promise<Map<string, string|null>>} - Map of URL to base64 data URL
 */
export async function loadMultipleImagesAsBase64Server(imageUrls) {
  if (!Array.isArray(imageUrls)) return new Map();
  
  const results = new Map();
  
  // Load images in parallel
  await Promise.all(
    imageUrls.map(async (url) => {
      const base64 = await loadImageAsBase64Server(url);
      results.set(url, base64);
    })
  );
  
  return results;
}

/**
 * Get optimized image dimensions for PDF
 * @param {number} originalWidth - Original image width
 * @param {number} originalHeight - Original image height
 * @param {number} maxWidth - Maximum width for PDF
 * @param {number} maxHeight - Maximum height for PDF
 * @returns {object} - Optimized dimensions {width, height}
 */
export function getOptimizedImageDimensions(originalWidth, originalHeight, maxWidth = 150, maxHeight = 100) {
  if (!originalWidth || !originalHeight) {
    return { width: maxWidth, height: maxHeight };
  }
  
  const aspectRatio = originalWidth / originalHeight;
  
  let width = maxWidth;
  let height = maxWidth / aspectRatio;
  
  if (height > maxHeight) {
    height = maxHeight;
    width = maxHeight * aspectRatio;
  }
  
  return { width, height };
}

/**
 * Check if URL is a valid image URL
 * @param {string} url - URL to check
 * @returns {boolean} - True if likely an image URL
 */
export function isValidImageUrl(url) {
  if (!url || typeof url !== 'string') return false;
  
  // Check for Firebase Storage URLs or common image patterns
  const firebasePattern = /firebasestorage\.googleapis\.com/;
  const commonImagePattern = /\.(jpg|jpeg|png|gif|bmp|webp)/i;
  
  return firebasePattern.test(url) || commonImagePattern.test(url);
}

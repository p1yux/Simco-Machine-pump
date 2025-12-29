/**
 * Utility functions for loading and converting images for PDF use
 * Uses Firebase SDK to bypass CORS issues
 */

import { ref, getBlob } from "firebase/storage";
import { storage } from "./firebase";

/**
 * Convert Firebase Storage image to base64 using Firebase SDK (bypasses CORS)
 * @param {string} storagePath - Firebase Storage path (e.g., "pumps/image.webp")
 * @returns {Promise<string|null>} - Base64 data URL or null if failed
 */
export async function firebaseImageToBase64(storagePath: string): Promise<string | null> {
  if (!storagePath) {
    console.log('No storage path provided');
    return null;
  }
  
  try {
    console.log('=== Firebase SDK Method ===');
    console.log('Loading Firebase image from path:', storagePath);
    
    // Check if Firebase storage is available
    if (!storage) {
      console.error('Firebase storage not initialized');
      throw new Error('Firebase storage not available');
    }
    
    // Create Firebase Storage reference
    console.log('Creating Firebase storage reference...');
    const imageRef = ref(storage, storagePath);
    
    // Get blob directly from Firebase (this should bypass CORS completely)
    console.log('Fetching blob from Firebase Storage using SDK...');
    const blob = await getBlob(imageRef);
    
    console.log('Firebase blob loaded successfully:', {
      size: blob.size,
      type: blob.type
    });
    
    // Convert blob to base64 data URL
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onloadend = () => {
        console.log('Firebase image converted to base64 successfully');
        resolve(reader.result as string);
      };
      
      reader.onerror = (error) => {
        console.error('Error converting Firebase blob to base64:', error);
        reject(error);
      };
      
      reader.readAsDataURL(blob);
    });
    
  } catch (error) {
    console.error('=== Firebase SDK Error ===');
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      name: error.name,
      storagePath: storagePath
    });
    
    // Provide specific error messages for common issues
    if (error.code === 'storage/unauthorized') {
      console.error('Firebase Storage permission denied. Please check:');
      console.error('1. Firebase Storage rules allow read access');
      console.error('2. The storage.rules file has been deployed to Firebase');
      console.error('3. Run: firebase deploy --only storage');
    } else if (error.code === 'storage/object-not-found') {
      console.error('Firebase Storage object not found:', storagePath);
      console.error('Please verify the file exists in Firebase Storage');
    } else if (error.code === 'storage/invalid-argument') {
      console.error('Invalid storage path:', storagePath);
    } else if (error.message.includes('network')) {
      console.error('Network error accessing Firebase Storage');
    }
    
    return null;
  }
}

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
    // Format: https://firebasestorage.googleapis.com/v0/b/project/o/path%2Ffile.ext?alt=media&token=...
    const url = new URL(firebaseUrl);
    console.log('URL pathname:', url.pathname);
    
    // Look for the pattern /o/encoded_path
    const pathMatch = url.pathname.match(/\/o\/(.+)$/);
    console.log('Path match result:', pathMatch);
    
    if (pathMatch && pathMatch[1]) {
      // Decode the path (Firebase encodes slashes as %2F)
      const decodedPath = decodeURIComponent(pathMatch[1]);
      console.log('Decoded Firebase path:', decodedPath);
      return decodedPath;
    }
    
    console.log('No path match found');
    return null;
  } catch (error) {
    console.error('Error extracting Firebase path:', error);
    return null;
  }
}

/**
 * Load image using Firebase SDK or fallback to placeholder
 * @param {string} imageUrl - Image URL (Firebase or regular HTTP)
 * @returns {Promise<string|null>} - Base64 data URL or null if failed
 */
export async function loadImageAsBase64(imageUrl: string): Promise<string | null> {
  if (!imageUrl) return null;
  
  try {
    console.log('loadImageAsBase64 called with:', imageUrl);
    
    // Try Firebase SDK method first (for Firebase Storage URLs)
    const firebasePath = extractFirebaseStoragePath(imageUrl);
    if (firebasePath) {
      console.log('Detected Firebase URL, using Firebase SDK for path:', firebasePath);
      const result = await firebaseImageToBase64(firebasePath);
      if (result) {
        console.log('Firebase SDK method successful');
        return result;
      } else {
        console.log('Firebase SDK method failed, will use placeholder');
        return null; // Don't fallback to HTTP, just use placeholder
      }
    } else {
      console.log('Not a Firebase URL, will use placeholder');
      return null; // For non-Firebase URLs, just use placeholder for now
    }
    
  } catch (error) {
    console.error('Error in loadImageAsBase64:', error);
    return null;
  }
}

/**
 * Load image via HTTP (fallback method for non-Firebase images)
 * @param {string} imageUrl - HTTP image URL
 * @returns {Promise<string|null>} - Base64 data URL or null if failed
 */
async function loadImageViaHTTP(imageUrl) {
  if (!imageUrl) return null;
  
  try {
    // Create a new image element
    const img = new Image();
    
    // Set CORS to allow cross-origin images
    img.crossOrigin = 'anonymous';
    
    return new Promise((resolve, reject) => {
      img.onload = () => {
        try {
          // Create canvas to convert image to base64
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          
          // Set canvas size to image size
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
          
          // Draw image on canvas
          ctx.drawImage(img, 0, 0);
          
          // Convert to base64 data URL
          const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
          resolve(dataUrl);
        } catch (error) {
          console.error('Error converting image to base64:', error);
          resolve(null);
        }
      };
      
      img.onerror = () => {
        console.error('Error loading image via HTTP:', imageUrl);
        resolve(null);
      };
      
      // Start loading the image
      img.src = imageUrl;
    });
  } catch (error) {
    console.error('Error in loadImageViaHTTP:', error);
    return null;
  }
}

/**
 * Load multiple images and convert to base64
 * @param {string[]} imageUrls - Array of image URLs
 * @returns {Promise<(string|null)[]>} - Array of base64 data URLs or null for failed images
 */
export async function loadMultipleImagesAsBase64(imageUrls: string[]): Promise<(string | null)[]> {
  if (!Array.isArray(imageUrls)) return [];
  
  const promises = imageUrls.map(url => loadImageAsBase64(url));
  return Promise.all(promises);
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
  
  // Check for common image extensions
  const imageExtensions = /\.(jpg|jpeg|png|gif|bmp|webp)(\?|$)/i;
  
  // Check for Firebase Storage URLs or common image patterns
  const firebasePattern = /firebasestorage\.googleapis\.com/;
  const commonImagePattern = /\.(jpg|jpeg|png|gif|bmp|webp)/i;
  
  return firebasePattern.test(url) || commonImagePattern.test(url) || imageExtensions.test(url);
}

/**
 * Create a placeholder image data URL
 * @param {number} width - Placeholder width
 * @param {number} height - Placeholder height
 * @param {string} text - Text to display in placeholder
 * @returns {string} - Base64 data URL of placeholder image
 */
export function createPlaceholderImage(width = 150, height = 100, text = 'Product Image') {
  try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = width;
    canvas.height = height;
    
    // Fill background
    ctx.fillStyle = '#f5f5f5';
    ctx.fillRect(0, 0, width, height);
    
    // Draw border
    ctx.strokeStyle = '#cccccc';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, width - 2, height - 2);
    
    // Draw text
    ctx.fillStyle = '#999999';
    ctx.font = '14px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, width / 2, height / 2);
    
    return canvas.toDataURL('image/png');
  } catch (error) {
    console.error('Error creating placeholder image:', error);
    return null;
  }
}
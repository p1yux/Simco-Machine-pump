// Utility functions for handling logo in PDFs

/**
 * Convert SVG to base64 data URL for use in PDFs
 * This is a client-side utility that can be used to prepare logos
 */
export async function svgToDataUrl(svgPath) {
  try {
    const response = await fetch(svgPath);
    const svgText = await response.text();
    const base64 = btoa(svgText);
    return `data:image/svg+xml;base64,${base64}`;
  } catch (error) {
    console.error('Error converting SVG to data URL:', error);
    return null;
  }
}

/**
 * Create a canvas element and convert SVG to PNG data URL
 * This provides better compatibility with PDF libraries
 */
export async function svgToPngDataUrl(svgPath, width = 200, height = 100) {
  try {
    const response = await fetch(svgPath);
    const svgText = await response.text();
    
    // Create a blob from the SVG
    const svgBlob = new Blob([svgText], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(svgBlob);
    
    // Create an image element
    const img = new Image();
    img.width = width;
    img.height = height;
    
    return new Promise((resolve, reject) => {
      img.onload = () => {
        // Create canvas and draw the image
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        
        // Set white background
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, width, height);
        
        // Draw the SVG
        ctx.drawImage(img, 0, 0, width, height);
        
        // Convert to PNG data URL
        const dataUrl = canvas.toDataURL('image/png');
        URL.revokeObjectURL(url);
        resolve(dataUrl);
      };
      
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Failed to load SVG'));
      };
      
      img.src = url;
    });
  } catch (error) {
    console.error('Error converting SVG to PNG:', error);
    return null;
  }
}

/**
 * Get logo as data URL for PDF use
 * Tries PNG conversion first, falls back to SVG, then to null
 */
export async function getLogoForPDF() {
  try {
    // Try PNG conversion first (better PDF compatibility)
    const pngDataUrl = await svgToPngDataUrl('/logo/logo.svg', 150, 75);
    if (pngDataUrl) return { type: 'png', data: pngDataUrl };
    
    // Fallback to SVG data URL
    const svgDataUrl = await svgToDataUrl('/logo/logo.svg');
    if (svgDataUrl) return { type: 'svg', data: svgDataUrl };
    
    // No logo available
    return null;
  } catch (error) {
    console.error('Error getting logo for PDF:', error);
    return null;
  }
}

/**
 * Text-based logo fallback
 * Returns formatted text that can be used when logo image is not available
 */
export function getTextLogo() {
  return {
    mainText: 'NU.ER.T.',
    subText: 'ROTARY VANE PUMPS',
    tagline: 'Soda Machine Pumps Manufacturer',
    color: { r: 220, g: 38, b: 38 } // Red color
  };
}
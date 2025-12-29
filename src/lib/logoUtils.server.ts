/**
 * Server-side logo utilities for PDF generation
 * Works in Node.js environment (API routes)
 */

import fs from 'fs';
import path from 'path';

/**
 * Get logo as base64 data URL for PDF use (server-side)
 * @returns {Promise<{type: string, data: string, width: number, height: number}|null>}
 */
export async function getLogoForPDFServer() {
  try {
    // Load PNG logo
    const pngPath = path.join(process.cwd(), 'public', 'logo', 'logo1.png');
    
    if (fs.existsSync(pngPath)) {
      console.log('[Server] Loading PNG logo from:', pngPath);
      const imageBuffer = fs.readFileSync(pngPath);
      const base64 = imageBuffer.toString('base64');
      const dataUrl = `data:image/png;base64,${base64}`;
      
      // Get image dimensions using image-size or calculate aspect ratio
      // For now, we'll return the data and let the PDF generator calculate dimensions
      console.log('[Server] PNG logo loaded successfully');
      return { type: 'png', data: dataUrl };
    }
    
    // Try SVG logo as fallback
    const svgPath = path.join(process.cwd(), 'public', 'logo', 'logo.svg');
    
    if (fs.existsSync(svgPath)) {
      console.log('[Server] Loading SVG logo from:', svgPath);
      const svgContent = fs.readFileSync(svgPath, 'utf-8');
      const base64 = Buffer.from(svgContent).toString('base64');
      const dataUrl = `data:image/svg+xml;base64,${base64}`;
      console.log('[Server] SVG logo loaded successfully');
      return { type: 'svg', data: dataUrl };
    }
    
    console.log('[Server] No logo file found, will use text fallback');
    return null;
    
  } catch (error) {
    console.error('[Server] Error loading logo:', error);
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

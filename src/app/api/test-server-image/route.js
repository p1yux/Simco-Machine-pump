import { NextResponse } from 'next/server';
import { loadImageAsBase64Server } from '@/lib/imageUtils.server';

/**
 * Test endpoint to verify server-side image loading works
 * Usage: POST with { "imageUrl": "https://firebasestorage.googleapis.com/..." }
 */
export async function POST(request) {
  try {
    const { imageUrl } = await request.json();
    
    if (!imageUrl) {
      return NextResponse.json(
        { error: 'imageUrl is required' },
        { status: 400 }
      );
    }

    console.log('[Test] Testing server-side image loading for:', imageUrl);
    
    const base64Data = await loadImageAsBase64Server(imageUrl);
    
    if (base64Data) {
      // Get size info
      const sizeInBytes = Math.round((base64Data.length * 3) / 4);
      const sizeInKB = (sizeInBytes / 1024).toFixed(2);
      
      return NextResponse.json({
        success: true,
        message: 'Image loaded successfully',
        imageUrl,
        dataUrlLength: base64Data.length,
        estimatedSize: `${sizeInKB} KB`,
        preview: base64Data.substring(0, 100) + '...',
      });
    } else {
      return NextResponse.json({
        success: false,
        message: 'Failed to load image',
        imageUrl,
      });
    }
    
  } catch (error) {
    console.error('[Test] Error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to test image loading', 
        details: error.message 
      },
      { status: 500 }
    );
  }
}

/**
 * GET endpoint for simple testing
 */
export async function GET() {
  return NextResponse.json({
    message: 'Server-side image loading test endpoint',
    usage: 'POST with { "imageUrl": "https://firebasestorage.googleapis.com/..." }',
    example: {
      method: 'POST',
      body: {
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/your-project/o/path%2Fimage.webp?alt=media&token=...'
      }
    }
  });
}

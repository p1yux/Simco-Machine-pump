# Firebase Storage Image Loading Fix for Email PDFs

## Problem
When generating PDFs manually (client-side), Firebase Storage images load correctly because:
- Browser environment has access to Firebase SDK client methods
- CORS configuration allows browser requests
- `getBlob()` method works in browser context

However, when generating PDFs for email attachments (server-side in API routes):
- Firebase SDK client methods don't work in Node.js
- CORS doesn't apply to server-side requests
- Images fail to load, resulting in placeholders in emailed PDFs

## Solution
Created separate server-side utilities that work in Node.js environment:

### 1. Server-Side Image Loader (`src/lib/imageUtils.server.js`)
- Uses native `fetch()` API instead of Firebase SDK
- Works with Firebase Storage URLs that include access tokens
- Converts images to base64 for PDF embedding
- Handles errors gracefully with fallback to placeholders

**Key Function:**
```javascript
loadImageAsBase64Server(imageUrl)
```
- Fetches image directly via HTTP
- Converts to base64 data URL
- Works in Node.js/API routes

### 2. Server-Side PDF Generator (`src/lib/pdfGenerator.server.js`)
- Mirror of client-side PDF generator
- Uses server-side image loading methods
- Optimized for Node.js environment
- Generates identical PDFs to client-side version

**Key Function:**
```javascript
getQuotePDFBlobServer(quote)
```
- Generates PDF with images in server environment
- Returns blob for email attachment

### 3. Updated Email API Route
- Now uses `getQuotePDFBlobServer()` instead of `getQuotePDFBlob()`
- Properly loads Firebase Storage images
- Attaches complete PDF with images to emails

## How It Works

### Client-Side (Manual Download)
```
User clicks "Download PDF"
  ↓
Uses: pdfGenerator.js
  ↓
Uses: imageUtils.js (Firebase SDK)
  ↓
getBlob() from Firebase Storage
  ↓
PDF with images downloaded
```

### Server-Side (Email Sending)
```
User clicks "Send"
  ↓
API Route: /api/send-quote-email
  ↓
Uses: pdfGenerator.server.js
  ↓
Uses: imageUtils.server.js (HTTP fetch)
  ↓
fetch() with Firebase URL + token
  ↓
PDF with images attached to email
```

## Firebase Storage URL Format
Firebase Storage URLs include access tokens:
```
https://firebasestorage.googleapis.com/v0/b/project-id/o/path%2Fto%2Fimage.webp?alt=media&token=abc123...
```

The token in the URL provides authentication, so server-side fetch works without additional auth.

## Files Created/Modified

### New Files:
- ✅ `src/lib/imageUtils.server.js` - Server-side image loading
- ✅ `src/lib/pdfGenerator.server.js` - Server-side PDF generation

### Modified Files:
- ✅ `src/app/api/send-quote-email/route.js` - Uses server-side PDF generator

### Unchanged (Still Used for Client-Side):
- `src/lib/imageUtils.js` - Client-side image loading
- `src/lib/pdfGenerator.js` - Client-side PDF generation

## Testing

### Test Server-Side Image Loading:
1. Add a quote with Firebase Storage images
2. Click "Send" button in `/admin/quotes`
3. Check email - PDF should include images

### Test Client-Side Still Works:
1. Click "Download PDF" button
2. PDF should download with images (as before)

### Debug Logging:
Server-side operations are prefixed with `[Server]` in console:
```
[Server] Starting PDF generation for quote: QN-0057
[Server] Preloading images using server-side fetch...
[Server] Found 2 images to preload
[Server] Image preloading completed. Loaded 2/2 images successfully.
```

## Why Two Separate Implementations?

### Client-Side (Browser):
- Uses Firebase SDK (`getBlob()`)
- Requires Firebase initialization
- Works with CORS
- Better for interactive features

### Server-Side (Node.js):
- Uses native `fetch()`
- No Firebase SDK needed
- Bypasses CORS (server-to-server)
- Required for API routes

## Troubleshooting

### Images Still Not Loading in Email?
1. **Check Firebase Storage URLs have tokens:**
   - URLs should include `?alt=media&token=...`
   - Without token, server can't access images

2. **Check Firebase Storage Rules:**
   ```
   rules_version = '2';
   service firebase.storage {
     match /b/{bucket}/o {
       match /{allPaths=**} {
         allow read: if true;  // Or your custom rules
       }
     }
   }
   ```

3. **Check Console Logs:**
   - Look for `[Server]` prefixed messages
   - Check for fetch errors
   - Verify image URLs are correct

4. **Test Image URLs Directly:**
   - Copy Firebase Storage URL from quote
   - Paste in browser - should display image
   - If browser can't load, server can't either

### Images Work in Downloaded PDF but Not Email?
- This was the original problem - now fixed!
- Ensure you're using the updated code
- Check API route imports `pdfGenerator.server.js`

## Performance Notes

- Server-side image loading is slightly slower than client-side
- Images are loaded in parallel for better performance
- Failed images fallback to placeholders gracefully
- No impact on client-side PDF generation speed

## Security Considerations

- Firebase Storage tokens are included in URLs (required)
- Tokens are temporary and scoped to specific files
- Server-side requests don't expose tokens to client
- No additional authentication needed for public images

## Future Enhancements

- Cache loaded images for repeated emails
- Support for Firebase Admin SDK (more secure)
- Image optimization before embedding
- Retry logic for failed image loads
- Progress tracking for large image sets

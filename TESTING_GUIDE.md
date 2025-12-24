# Complete Testing Guide - Email with Firebase Images

## Prerequisites
- Development server running: `npm run dev`
- At least one quote with Firebase Storage images in Firestore
- Valid email configuration in `.env.local`

## Test 1: Server-Side Image Loading (Isolated Test)

### Purpose
Verify that the server can load Firebase Storage images independently.

### Steps
1. Get a Firebase Storage image URL from one of your quotes
2. Use curl or Postman to test:

```bash
curl -X POST http://localhost:3000/api/test-server-image \
  -H "Content-Type: application/json" \
  -d '{
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/simco-soda/o/pumps%2Fimage.webp?alt=media&token=YOUR_TOKEN"
  }'
```

### Expected Result
```json
{
  "success": true,
  "message": "Image loaded successfully",
  "imageUrl": "https://firebasestorage.googleapis.com/...",
  "dataUrlLength": 123456,
  "estimatedSize": "45.23 KB",
  "preview": "data:image/webp;base64,UklGRiQAAABXRUJQVlA4..."
}
```

### What to Check
- ✅ `success: true`
- ✅ `estimatedSize` shows reasonable file size
- ✅ `preview` starts with `data:image/`

### If It Fails
- Check console for `[Server]` error messages
- Verify Firebase Storage URL includes `?alt=media&token=...`
- Test URL directly in browser - should display image
- Check Firebase Storage rules allow read access

---

## Test 2: Email Sending (Full Integration Test)

### Purpose
Test the complete flow: PDF generation with images + email sending.

### Steps

#### Option A: Using Test Page
1. Open `http://localhost:3000/test-email-send`
2. **Important:** Edit the file to change test email to your email:
   ```javascript
   // In src/app/test-email-send/page.jsx
   email: 'your-email@example.com', // Change this!
   ```
3. Click "Send Test Email"
4. Check your inbox

#### Option B: Using Real Quote
1. Go to `http://localhost:3000/admin/quotes`
2. Find a quote with:
   - Valid email address
   - At least one item with Firebase Storage image
3. Click "Send" button
4. Confirm the email address
5. Wait for success message
6. Check recipient's inbox

### Expected Result

#### In Browser:
- Success message: "Email sent successfully!"
- Quote status updates to "sent"

#### In Console:
```
[Server] Starting PDF generation for quote: QN-0057
[Server] Preloading images using server-side fetch...
[Server] Found 2 images to preload
[Server] Loading image from URL (server-side): https://firebasestorage...
[Server] Image content type: image/webp
[Server] Successfully loaded image (server-side), size: 45234
[Server] Image preloading completed. Loaded 2/2 images successfully.
[Server] Using preloaded image for: Magnetic Drive Pump
[Server] Successfully added WEBP image to PDF for: Magnetic Drive Pump
[Server] PDF generation completed successfully
Sending email to: customer@example.com
Email sent successfully
```

#### In Email Inbox:
- Email received from: nuert.india@gmail.com
- Subject: "Quotation QN-XXXX - Simco Soda Fountains Pvt.Ltd."
- HTML email with:
  - Personalized greeting
  - Red quotation details box
  - Contact section
  - Footer sections
- **PDF Attachment with Firebase Storage images visible** ✅

### What to Check in PDF
1. Open the attached PDF
2. Navigate to item detail pages
3. Verify product images are displayed (not placeholders)
4. Check image quality is good

---

## Test 3: Manual PDF Download (Regression Test)

### Purpose
Ensure client-side PDF generation still works correctly.

### Steps
1. Go to `http://localhost:3000/admin/quotes`
2. Click "Download PDF" button on any quote
3. PDF should download immediately

### Expected Result
- PDF downloads to your computer
- Open PDF and verify:
  - All pages present
  - Firebase Storage images visible
  - Same quality as before

### What to Check
- ✅ Download works immediately
- ✅ Images appear in PDF
- ✅ No console errors

---

## Test 4: Error Handling

### Purpose
Verify graceful handling of missing/broken images.

### Test 4A: Missing Image URL
1. Create a quote with an item that has no image
2. Send email
3. Expected: PDF generated with placeholder, email sent successfully

### Test 4B: Invalid Image URL
1. Manually edit a quote in Firestore
2. Set image URL to invalid value (e.g., "https://invalid.url/image.jpg")
3. Send email
4. Expected: PDF generated with placeholder, email sent successfully

### Test 4C: Network Error
1. Disconnect internet briefly
2. Try to send email
3. Expected: Error message shown, quote status not updated

---

## Test 5: Performance Test

### Purpose
Verify performance with multiple images.

### Steps
1. Create a quote with 5+ items, each with Firebase Storage images
2. Click "Send"
3. Monitor console for timing

### Expected Result
- All images load in parallel
- Total time: ~1-3 seconds (depends on image sizes)
- Console shows: "Loaded X/X images successfully"

### What to Check
- ✅ Images load in parallel (not sequential)
- ✅ Failed images don't block others
- ✅ Reasonable total time

---

## Debugging Checklist

### If Images Don't Appear in Email PDF:

#### 1. Check Firebase Storage URLs
```javascript
// Good URL (has token):
https://firebasestorage.googleapis.com/v0/b/simco-soda/o/pumps%2Fimage.webp?alt=media&token=abc123

// Bad URL (no token):
https://firebasestorage.googleapis.com/v0/b/simco-soda/o/pumps%2Fimage.webp
```

#### 2. Check Console Logs
Look for:
- `[Server]` prefixed messages
- "Successfully loaded image" messages
- Error messages with details

#### 3. Test Image URL Directly
```bash
# Should return image data
curl "YOUR_FIREBASE_STORAGE_URL"
```

#### 4. Check Firebase Storage Rules
```javascript
// In Firebase Console > Storage > Rules
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
    }
  }
}
```

#### 5. Verify Server-Side Code is Used
```javascript
// In src/app/api/send-quote-email/route.js
// Should import from .server.js:
import { getQuotePDFBlobServer } from '@/lib/pdfGenerator.server';
```

#### 6. Check Email Configuration
```env
# In .env.local
EMAIL_USER=nuert.india@gmail.com
EMAIL_PORT=465
EMAIL_PASSWORD="zvmn qujp feog vpcb"
EMAIL_FROM=nuert.india@gmail.com
EMAIL_SERVER=smtp.gmail.com
```

---

## Success Criteria

### ✅ All Tests Pass When:
1. Server-side image loading test returns success
2. Email received with PDF attachment
3. PDF attachment contains Firebase Storage images (not placeholders)
4. Manual PDF download still works
5. Error cases handled gracefully
6. Console shows successful image loading logs

### 🎉 You're Done!
If all tests pass, your email sending with Firebase Storage images is working perfectly!

---

## Quick Test Commands

```bash
# Start dev server
npm run dev

# Test server-side image loading (replace URL)
curl -X POST http://localhost:3000/api/test-server-image \
  -H "Content-Type: application/json" \
  -d '{"imageUrl": "YOUR_FIREBASE_URL"}'

# Check logs
# Look for [Server] messages in terminal
```

---

## Common Issues & Solutions

### Issue: "Failed to load image"
**Solution:** Check Firebase Storage URL has token parameter

### Issue: "Permission denied"
**Solution:** Update Firebase Storage rules to allow read access

### Issue: "Email not sending"
**Solution:** Verify Gmail App Password in .env.local

### Issue: "Images work in download but not email"
**Solution:** Verify API route imports from pdfGenerator.server.js

### Issue: "Placeholder instead of image"
**Solution:** Check console for [Server] error messages, verify image URL

---

## Support

If issues persist:
1. Check all console logs (both browser and server)
2. Review `FIREBASE_IMAGE_FIX_SUMMARY.md`
3. Test with `test-server-image` endpoint first
4. Verify Firebase Storage configuration
5. Check email configuration in .env.local

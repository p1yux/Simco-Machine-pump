# Email Quote Sending Implementation

## Overview
This implementation adds email sending functionality to the admin panel's quotes list. When an admin clicks "Send" on a quote, it automatically sends a professionally formatted email with the quote PDF attached.

## Features Implemented

### 1. Email API Route (`/api/send-quote-email`)
- **Location**: `src/app/api/send-quote-email/route.js`
- **Functionality**:
  - Generates PDF from quote data
  - Creates HTML email with professional design matching the provided screenshots
  - Attaches PDF to email
  - Sends email using nodemailer with Gmail SMTP

### 2. Updated QuotesList Component
- **Location**: `src/components/custom/admin/QuotesList.jsx`
- **Changes**:
  - Modified `handleSend` function to call the email API
  - Added confirmation dialog before sending
  - Shows success/error messages
  - Updates quote status to "sent" after successful email delivery

### 3. Email Template Design
The email includes:
- Personalized greeting with customer name
- Professional introduction from Simco Soda Fountains Pvt.Ltd.
- **Quotation Details Section** (red background with white text):
  - Quotation To: Customer name
  - Quotation No: Quote ID
  - Amount: Total amount with GST
  - Date: Current date
- **Contact Section**: "Have Any Questions?" with contact button
- **Footer Sections**:
  - Contact information bar (red background)
  - About Us section
  - Social media section
  - Copyright footer
- **PDF Attachment**: Complete quote with all items and terms

## Email Configuration

### Environment Variables (.env.local)
```env
EMAIL_USER=nuert.india@gmail.com
EMAIL_PORT=465
EMAIL_PASSWORD="zvmn qujp feog vpcb"
EMAIL_FROM=nuert.india@gmail.com
EMAIL_SERVER=smtp.gmail.com
```

### Gmail App Password Setup
The `EMAIL_PASSWORD` is a Gmail App Password (not your regular Gmail password):
1. Go to Google Account settings
2. Enable 2-Step Verification
3. Generate an App Password for "Mail"
4. Use the generated password in .env.local

## Testing

### Test Page
- **URL**: `http://localhost:3000/test-email-send`
- **Purpose**: Test email sending without affecting real quotes
- **Instructions**:
  1. Update the test email address in the code
  2. Click "Send Test Email"
  3. Check your inbox for the email with PDF attachment

### Production Usage
1. Navigate to `/admin/quotes`
2. Find the quote you want to send
3. Click the "Send" button
4. Confirm the email address in the dialog
5. Email will be sent with PDF attached
6. Quote status updates to "sent"

## Email Content Structure

### Header
- Greeting: "DEAR {Customer Name}"
- Introduction from Simco Soda Fountains Pvt.Ltd.
- Request to check attachment

### Quotation Details (Red Box)
- Title: "QUOTATION DETAILS"
- Table with:
  - Quotation To
  - Quotation No
  - Amount (with ₹ symbol and proper formatting)
  - Date

### Contact Section
- "HAVE ANY QUESTIONS?" heading
- Red "CONTACT US" button linking to sales@nuert.in

### Footer Information
- Red bar with: sales@nuert.in | 1800 843 9040 | www.sodamachinepump.com
- About Us section
- Social media section
- Copyright notice

## Dependencies
- `nodemailer`: ^7.0.12 (already installed)
- Uses existing PDF generation from `@/lib/pdfGenerator`

## Error Handling
- Validates quote data and email address
- Catches PDF generation errors
- Catches email sending errors
- Shows user-friendly error messages
- Logs detailed errors to console for debugging

## Security Notes
- Email credentials stored in .env.local (not committed to git)
- Uses Gmail App Password (more secure than regular password)
- Validates input data before processing
- Uses secure SMTP connection (port 465)

## Future Enhancements
- Add email templates for different quote types
- Support CC/BCC recipients
- Add email sending history/logs
- Support multiple attachments
- Add email preview before sending

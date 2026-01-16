import { NextResponse } from 'next/server';
import { sendEmail } from '@/lib/mailer';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { fullName, email, request: requestText, pumpNames, accessoryNames } = data;

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    const emailHTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; line-height: 1.6; color: #1a1a1a; margin: 0; padding: 0; background-color: #f9f9f9; }
    .container { max-width: 600px; margin: 20px auto; background: #ffffff; border: 1px solid #e1e1e1; }
    .header { background-color: #1a1a1a; color: #ffffff; padding: 40px 20px; text-align: center; }
    .header h1 { margin: 0; font-size: 24px; letter-spacing: 2px; text-transform: uppercase; }
    .content { padding: 40px 30px; }
    .greeting { font-size: 18px; font-weight: bold; margin-bottom: 20px; }
    .message { font-size: 16px; color: #4a4a4a; margin-bottom: 30px; }
    .details-box { background-color: #f5f5f5; border-left: 4px solid #1a1a1a; padding: 20px; margin-bottom: 30px; }
    .details-title { font-size: 12px; font-bold: true; color: #888; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px; }
    .details-content { font-size: 14px; color: #333; }
    .items-list { margin: 0; padding: 0; list-style: none; }
    .items-list li { display: inline-block; background: #eee; padding: 4px 10px; font-size: 12px; margin-right: 5px; margin-bottom: 5px; border-radius: 2px; }
    .footer { padding: 30px; text-align: center; border-top: 1px solid #f0f0f0; font-size: 12px; color: #999; }
    .cta-button { display: inline-block; padding: 15px 30px; background-color: #1a1a1a; color: #ffffff; text-decoration: none; font-weight: bold; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin-top: 20px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>SIMCO SODA FOUNTAINS PVT LTD</h1>
    </div>
    <div class="content">
      <p class="greeting">DEAR ${fullName.toUpperCase()},</p>
      <p class="message">Thank you for reaching out to Simco Soda Fountains Pvt Ltd — Exclusive distributors of NUERT pumps in India. We have received your request for a quotation and our engineering team is currently reviewing your requirements.</p>
      
      <div class="details-box">
        <div class="details-title">Request Summary</div>
        <div class="details-content">
          ${requestText ? `<p><strong>Message:</strong> ${requestText}</p>` : ''}
          ${pumpNames && pumpNames.length > 0 ? `
            <p><strong>Interested Products:</strong></p>
            <ul class="items-list">
              ${pumpNames.map(name => `<li>${name}</li>`).join('')}
              ${accessoryNames ? accessoryNames.map(name => `<li>${name}</li>`).join('') : ''}
            </ul>
          ` : ''}
        </div>
      </div>

      <p class="message">One of our technical consultants will contact you within 4-8 business hours with a detailed proposal tailored to your needs.</p>
      
      <p class="message">If you have any urgent queries, feel free to reply to this email or call us at <strong>+91 99980 14999</strong>.</p>
      
      <center>
        <a href="https://sodamachinepump.com" class="cta-button">Visit Our Website</a>
      </center>
    </div>
    <div class="footer">
      <p>&copy; 2026 Simco Soda Fountains Pvt Ltd. All Rights Reserved.</p>
      <p>Shop no 1, Ground Floor, Dhanlaxmi Complex, Kewdawadi Main Road, Rajkot, Gujarat</p>
    </div>
  </div>
</body>
</html>
    `;

    await sendEmail({
      to: email,
      subject: 'Confirmation: Your Quotation Request - Simco Soda Fountains Pvt Ltd',
      html: emailHTML,
    });

    return NextResponse.json({ success: true, message: 'Confirmation email sent' });
  } catch (error: any) {
    console.error('Error sending confirmation email:', error);
    return NextResponse.json({ error: 'Failed to send confirmation email', details: error.message }, { status: 500 });
  }
}

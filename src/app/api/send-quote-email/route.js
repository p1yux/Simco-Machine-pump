import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { getQuotePDFBlobServer } from '@/lib/pdfGenerator.server';

export async function POST(request) {
  try {
    const quote = await request.json();
    
    if (!quote || !quote.contact || !quote.contact.email) {
      return NextResponse.json(
        { error: 'Invalid quote data or missing email' },
        { status: 400 }
      );
    }

    // Generate PDF blob using server-side generator
    console.log('Generating PDF for quote (server-side):', quote.id);
    const pdfBlob = await getQuotePDFBlobServer(quote);
    
    if (!pdfBlob) {
      return NextResponse.json(
        { error: 'Failed to generate PDF' },
        { status: 500 }
      );
    }

    // Convert blob to buffer
    const pdfBuffer = Buffer.from(await pdfBlob.arrayBuffer());
    
    // Calculate totals
    const subtotal = quote.items.reduce((sum, item) => {
      return sum + ((item.price || 0) * (item.quantity || 1));
    }, 0);
    const gst = subtotal * 0.18;
    const grandTotal = subtotal + gst;
    
    // Format date
    const quoteDate = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });

    // Create email transporter
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_SERVER,
      port: parseInt(process.env.EMAIL_PORT),
      secure: true, // true for 465
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    // Email HTML content with the design from screenshots
    const emailHTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body {
      font-family: Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      margin: 0;
      padding: 0;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
    }
    .header {
      text-align: center;
      margin-bottom: 30px;
    }
    .greeting {
      font-size: 16px;
      margin-bottom: 20px;
    }
    .quotation-details {
      background-color: #dc2626;
      color: white;
      padding: 30px;
      margin: 30px 0;
      text-align: center;
    }
    .quotation-details h2 {
      font-size: 28px;
      margin: 0 0 30px 0;
      font-weight: bold;
    }
    .details-table {
      width: 100%;
      max-width: 400px;
      margin: 0 auto;
      border-collapse: collapse;
    }
    .details-table td {
      padding: 12px;
      border: 2px solid white;
      font-size: 16px;
    }
    .details-table td:first-child {
      font-weight: bold;
      text-align: left;
      width: 45%;
    }
    .details-table td:last-child {
      text-align: left;
      width: 55%;
    }
    .contact-section {
      background-color: #f5f5f5;
      padding: 30px;
      text-align: center;
      margin: 30px 0;
    }
    .contact-section h3 {
      font-size: 24px;
      color: #666;
      margin: 0 0 20px 0;
    }
    .contact-button {
      display: inline-block;
      background-color: #dc2626;
      color: white;
      padding: 12px 40px;
      text-decoration: none;
      border-radius: 25px;
      font-weight: bold;
      font-size: 14px;
    }
    .footer-red {
      background-color: #dc2626;
      color: white;
      padding: 20px;
      text-align: center;
      margin: 30px 0;
    }
    .footer-red p {
      margin: 5px 0;
      font-size: 14px;
    }
    .about-section {
      display: flex;
      justify-content: space-between;
      margin: 30px 0;
      padding: 20px 0;
    }
    .about-column {
      flex: 1;
      padding: 0 20px;
    }
    .about-column h4 {
      font-size: 16px;
      color: #666;
      margin-bottom: 10px;
    }
    .about-column p {
      font-size: 13px;
      color: #666;
      line-height: 1.6;
    }
    .social-icons {
      margin-top: 10px;
    }
    .social-icons span {
      display: inline-block;
      width: 30px;
      height: 30px;
      border: 1px solid #ccc;
      margin-right: 10px;
    }
    .footer-copyright {
      background-color: #dc2626;
      color: white;
      padding: 15px;
      text-align: center;
      font-size: 14px;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="greeting">
      <p>DEAR <strong>${quote.contact.fullName || 'Valued Customer'}</strong></p>
      <p>Greetings from Simco Soda Fountains Pvt.Ltd..</p>
      <p>We are pleased to submit our products quotation to you. Please check the attachment for QUOTATION</p>
      <p>Please feel free to contact us if you have any doubts or query regarding our quotation.</p>
    </div>

    <div class="quotation-details">
      <h2>QUOTATION DETAILS</h2>
      <table class="details-table">
        <tr>
          <td>Quotation To</td>
          <td>${quote.contact.fullName || 'N/A'}</td>
        </tr>
        <tr>
          <td>Quotation No</td>
          <td>${quote.id || 'N/A'}</td>
        </tr>
        <tr>
          <td>Amount</td>
          <td>₹ ${grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
        </tr>
        <tr>
          <td>Date</td>
          <td>${quoteDate}</td>
        </tr>
      </table>
    </div>

    <div class="contact-section">
      <h3>HAVE ANY QUESTIONS?</h3>
      <a href="mailto:sales@nuert.in" class="contact-button">CONTACT US</a>
    </div>

    <div class="footer-red">
      <p><strong>sales@nuert.in</strong> | <strong>1800 843 9040</strong> | <strong>www.sodamachinepump.com</strong></p>
    </div>

    <div class="about-section">
      <div class="about-column">
        <h4>ABOUT US</h4>
        <p>Nuert srl was founded in 1988 by two partners with consolidated working experience in industrial quality and mechanical working.</p>
      </div>
      <div class="about-column">
        <h4>WE ARE SOCIAL</h4>
        <div class="social-icons">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <p>"Nuert India Shop no 1, Ground Floor, Dhanlaxmi Complex, Kewdawadi Main Road,</p>
      </div>
    </div>

    <div class="footer-copyright">
      <p><strong>Copyright 2015 NUERT India</strong> | www.sodamachinepump.com</p>
    </div>
  </div>
</body>
</html>
    `;

    // Send email
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: quote.contact.email,
      subject: `Quotation ${quote.id || ''} - Simco Soda Fountains Pvt.Ltd.`,
      html: emailHTML,
      attachments: [
        {
          filename: `Quote_${quote.id || 'Q001'}_${quoteDate.replace(/\//g, '-')}.pdf`,
          content: pdfBuffer,
          contentType: 'application/pdf',
        },
      ],
    };

    console.log('Sending email to:', quote.contact.email);
    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully');

    return NextResponse.json({ 
      success: true, 
      message: 'Email sent successfully' 
    });

  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email', details: error.message },
      { status: 500 }
    );
  }
}

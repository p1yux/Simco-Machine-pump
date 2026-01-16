import { NextResponse } from 'next/server';
import { sendEmail } from '@/lib/mailer';
import { getPerformaPDFBlob } from '@/lib/performaGenerator.server';

export async function POST(request: Request) {
    try {
        const quote = await request.json();

        if (!quote || !quote.contact || !quote.contact.email) {
            return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
        }

        const pdfBlob = await getPerformaPDFBlob(quote);
        const pdfBuffer = Buffer.from(await pdfBlob.arrayBuffer());

        const emailHTML = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; }
    .header { background: #dc2626; color: white; padding: 20px; text-align: center; }
    .content { padding: 20px; }
    .bank-details { background: #f9f9f9; padding: 15px; border-left: 4px solid #dc2626; margin: 20px 0; }
    .footer { font-size: 12px; color: #777; text-align: center; margin-top: 30px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>PROFORMA INVOICE</h1>
    </div>
    <div class="content">
      <p>Dear ${quote.contact.fullName},</p>
      <p>We are pleased to inform you that your quotation has been approved. Please find the attached <strong>Proforma Invoice</strong> for your order.</p>
      
      <p>Kindly process the payment as per the bank details mentioned below to proceed with the order execution.</p>
      
      <div class="bank-details">
        <strong>Bank Details:</strong><br>
        Account Name: SIMCO SODA FOUNTAINS PVT.LTD.<br>
        Bank: HDFC BANK LTD<br>
        Branch: Kewdawadi, Rajkot<br>
        Account Type: Current Account
      </div>

      <p>Please share the payment transaction receipt once the transfer is completed.</p>
      
      <p>If you have any questions, feel free to contact us at +91 99980 14999.</p>
    </div>
    <div class="footer">
      &copy; 2026 Simco Soda Fountains Pvt.Ltd. | www.sodamachinepump.com
    </div>
  </div>
</body>
</html>
    `;

        await sendEmail({
            to: quote.contact.email,
            subject: `Proforma Invoice ${quote.id || ''} - Simco Soda Fountains Pvt.Ltd.`,
            html: emailHTML,
            attachments: [
                {
                    filename: `Proforma_Invoice_${quote.id || 'PI'}.pdf`,
                    content: pdfBuffer,
                    contentType: 'application/pdf',
                },
            ],
        });

        return NextResponse.json({ success: true, message: 'Proforma Invoice sent successfully' });
    } catch (error: any) {
        console.error('Error sending performa invoice:', error);
        return NextResponse.json({ error: 'Failed to send performa invoice', details: error.message }, { status: 500 });
    }
}

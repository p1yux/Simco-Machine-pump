import { NextResponse } from 'next/server';
import { QuotePDFGenerator } from '@/lib/pdfGenerator';

export async function POST(request) {
  try {
    const quote = await request.json();
    
    if (!quote || !quote.contact || !quote.items) {
      return NextResponse.json(
        { error: 'Invalid quote data provided' },
        { status: 400 }
      );
    }

    const generator = new QuotePDFGenerator();
    await generator.generateQuotePDF(quote);
    
    const pdfBlob = generator.getPDFBlob();
    
    if (!pdfBlob) {
      return NextResponse.json(
        { error: 'Failed to generate PDF' },
        { status: 500 }
      );
    }

    // Convert blob to buffer for response
    const buffer = await pdfBlob.arrayBuffer();
    
    const filename = `Quote_${quote.id || 'Q001'}_${new Date().toISOString().split('T')[0]}.pdf`;
    
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': buffer.byteLength.toString(),
      },
    });
    
  } catch (error) {
    console.error('PDF generation error:', error);
    return NextResponse.json(
      { error: 'Internal server error while generating PDF' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { message: 'PDF generation API endpoint. Use POST with quote data.' },
    { status: 200 }
  );
}
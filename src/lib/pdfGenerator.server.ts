import { BasePDFGenerator, COMPANY_INFO } from './pdf/BaseGenerator';

const TERMS_CONDITIONS = [
  "100 % Advance Payment Against Proforma Invoice.",
  "Our responsibility ceases soon after the goods leave from our premises.",
  "Packing & Forwarding charges bared by simco soda fountains pvt. ltd.",
  "Delivery: 6 TO 8 Weeks on receipt of PO with advance payment.",
  "Insurance covered by simco soda fountains pvt. ltd.",
  "Subject to Rajkot Jurisdiction."
];

export class QuotePDFGeneratorServer extends BasePDFGenerator {
  async generateQuotePDF(quote) {
    try {
      await this.preloadImages(quote.items);

      // Page 1: Main Quote
      await this.addHeader('QUOTATION');
      let y = 65;
      y = this.addQuoteDetails(quote, y);
      this.addItemsTable(quote, y);
      this.addFooter();

      // Individual Item Pages
      for (let i = 0; i < quote.items.length; i++) {
        this.pdf.addPage();
        await this.createItemPage(quote.items[i], i + 1);
      }

      // Terms Page
      this.pdf.addPage();
      this.createTermsPage();

      return this.pdf;
    } catch (error) {
      console.error('[QuoteGenerator] Error:', error);
      throw error;
    }
  }

  private addQuoteDetails(quote, y) {
    this.pdf.setDrawColor(200);
    this.pdf.rect(this.margin, y, this.contentWidth * 0.6, 25);
    this.pdf.rect(this.margin + (this.contentWidth * 0.6), y, this.contentWidth * 0.4, 25);

    this.pdf.setFontSize(10);
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.text('To:', this.margin + 5, y + 7);
    this.pdf.setFont('helvetica', 'normal');
    this.pdf.text([
      quote.contact.fullName || '',
      quote.contact.company || '',
      quote.contact.email || ''
    ].filter(Boolean), this.margin + 5, y + 12);

    const rightX = this.margin + (this.contentWidth * 0.6) + 5;
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.text(`Ref: ${quote.id || 'DRAFT'}`, rightX, y + 7);
    this.pdf.text(`Date: ${new Date().toLocaleDateString()}`, rightX, y + 13);

    return y + 35;
  }

  private addItemsTable(quote, y) {
    const headers = ['#', 'ITEMS', 'UNIT PRICE', 'QTY', 'TOTAL'];
    const widths = [15, 80, 30, 20, 25];
    const rows = quote.items.map((item, i) => [
      i + 1,
      item.name || 'Item',
      item.price?.toLocaleString() || '0',
      item.quantity || 1,
      ((item.price || 0) * (item.quantity || 1)).toLocaleString()
    ]);

    const finalY = this.addTable(headers, widths, rows, y);

    // Totals
    const subtotal = quote.items.reduce((acc, item) => acc + (item.price || 0) * (item.quantity || 1), 0);
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.text(`Total: ${subtotal.toLocaleString()}`, this.pageWidth - this.margin, finalY + 10, { align: 'right' });
  }

  private async createItemPage(item, num) {
    await this.addHeader();
    let y = 60;
    this.pdf.setFillColor(243, 244, 246);
    this.pdf.rect(this.margin, y, this.contentWidth, 10, 'F');
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.text(`${num}) ${item.name}`, this.margin + 5, y + 7);

    // Image
    if (item.image && this.loadedImages.get(item.image)) {
      this.pdf.addImage(this.loadedImages.get(item.image)!, 'JPEG', this.margin, y + 15, this.contentWidth, 60);
    }

    this.addFooter();
  }

  private createTermsPage() {
    this.addHeader('TERMS & CONDITIONS');
    let y = 70;
    this.pdf.setFontSize(10);
    TERMS_CONDITIONS.forEach(term => {
      this.pdf.text(`• ${term}`, this.margin, y);
      y += 6;
    });
    this.addFooter();
  }
}

export async function getQuotePDFBlobServer(quote) {
  const g = new QuotePDFGeneratorServer();
  await g.generateQuotePDF(quote);
  return g.instance.output('blob');
}

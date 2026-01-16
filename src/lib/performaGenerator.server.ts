import { BasePDFGenerator } from './pdf/BaseGenerator';

const BANK_DETAILS = {
    accountName: "SIMCO SODA FOUNTAINS PVT.LTD.",
    bankName: "HDFC BANK LTD",
    accountNumber: "50200023456789", // Placeholder
    ifscCode: "HDFC0001234",          // Placeholder
    branch: "Kewdawadi, Rajkot",
    accountType: "Current Account"
};

export class PerformaInvoiceGeneratorServer extends BasePDFGenerator {
    async generate(quote) {
        try {
            await this.preloadImages(quote.items);

            // Page 1: Main Proforma
            await this.addHeader('PROFORMA INVOICE');
            let y = 65;
            y = this.addBillTo(quote, y);
            y = this.addItemsTable(quote, y);
            this.addBankDetails(y);
            this.addFooter();

            // Additional Item Pages
            for (let i = 0; i < quote.items.length; i++) {
                this.pdf.addPage();
                await this.createItemPage(quote.items[i], i + 1);
            }

            return this.pdf;
        } catch (error) {
            console.error('[PerformaGenerator] Error:', error);
            throw error;
        }
    }

    private addBillTo(quote, y) {
        this.pdf.setDrawColor(200);
        this.pdf.rect(this.margin, y, this.contentWidth * 0.6, 25);
        this.pdf.rect(this.margin + (this.contentWidth * 0.6), y, this.contentWidth * 0.4, 25);

        this.pdf.setFontSize(10);
        this.pdf.setFont('helvetica', 'bold');
        this.pdf.text('Bill To:', this.margin + 5, y + 7);
        this.pdf.setFont('helvetica', 'normal');
        this.pdf.text([
            quote.contact.fullName || '',
            quote.contact.company || '',
            quote.contact.email || ''
        ].filter(Boolean), this.margin + 5, y + 12);

        const rightX = this.margin + (this.contentWidth * 0.6) + 5;
        this.pdf.setFont('helvetica', 'bold');
        this.pdf.text(`PI No: ${quote.id || 'PI-001'}`, rightX, y + 7);
        this.pdf.text(`Date: ${new Date().toLocaleDateString()}`, rightX, y + 13);

        return y + 35;
    }

    private addItemsTable(quote, y) {
        const headers = ['#', 'ITEMS', 'QTY', 'PRICE', 'TOTAL'];
        const widths = [15, 80, 20, 30, 25];
        const rows = quote.items.map((item, i) => [
            i + 1,
            item.name || 'Item',
            item.quantity || 1,
            item.price?.toLocaleString() || '0',
            ((item.price || 0) * (item.quantity || 1)).toLocaleString()
        ]);

        return this.addTable(headers, widths, rows, y);
    }

    private addBankDetails(y) {
        y += 10;
        this.pdf.setFontSize(11);
        this.pdf.setFont('helvetica', 'bold');
        this.pdf.setTextColor(220, 38, 38);
        this.pdf.text('BANK TRANSFER DETAILS', this.margin, y);

        y += 7;
        this.pdf.setFontSize(9);
        this.pdf.setFont('helvetica', 'normal');
        this.pdf.setTextColor(0);

        const details = [
            `A/C Name: ${BANK_DETAILS.accountName}`,
            `Bank: ${BANK_DETAILS.bankName}`,
            `A/C No: ${BANK_DETAILS.accountNumber}`,
            `IFSC: ${BANK_DETAILS.ifscCode}`,
            `Branch: ${BANK_DETAILS.branch}`
        ];

        details.forEach(d => {
            this.pdf.text(d, this.margin, y);
            y += 5;
        });
    }

    private async createItemPage(item, num) {
        await this.addHeader();
        let y = 60;
        this.pdf.setFillColor(243, 244, 246);
        this.pdf.rect(this.margin, y, this.contentWidth, 10, 'F');
        this.pdf.setFont('helvetica', 'bold');
        this.pdf.text(`${num}) ${item.name}`, this.margin + 5, y + 7);

        const img = item.image || item.imageUrl;
        if (img && this.loadedImages.get(img)) {
            this.pdf.addImage(this.loadedImages.get(img)!, 'JPEG', this.margin, y + 15, this.contentWidth, 60);
        }
        this.addFooter();
    }
}

export async function getPerformaPDFBlob(quote) {
    const g = new PerformaInvoiceGeneratorServer();
    await g.generate(quote);
    return g.instance.output('blob');
}

import jsPDF from 'jspdf';
import { loadMultipleImagesAsBase64Server } from '../imageUtils.server';
import { getLogoForPDFServer, getTextLogo } from '../logoUtils.server';

export const COMPANY_INFO = {
    name: "SIMCO SODA FOUNTAINS PVT.LTD.",
    address: "Shop no 1, Ground Floor, Dhanlaxmi Complex, Kewdawadi Main Road, Rajkot,Gujarat",
    website: "www.sodamachinepump.com",
    phone: "Ph: 9825950600",
    email: "E-mail: sales@nuert.in",
    gst: "GST No.: 24AAWCS0263NTZS",
    pan: "PAN: AAWCS0263N"
};

export abstract class BasePDFGenerator {
    protected pdf: jsPDF;
    protected pageWidth = 210;
    protected pageHeight = 297;
    protected margin = 20;
    protected contentWidth: number;
    protected loadedImages: Map<string, string | null> = new Map();

    constructor() {
        this.pdf = new jsPDF('p', 'mm', 'a4');
        this.contentWidth = this.pageWidth - (this.margin * 2);
    }

    protected async preloadImages(items: any[]) {
        const imageUrls = items.map(i => i.image || i.imageUrl).filter(Boolean);
        if (imageUrls.length > 0) {
            this.loadedImages = await loadMultipleImagesAsBase64Server(imageUrls);
        }
    }

    protected async addHeader(title?: string) {
        try {
            const logo = await getLogoForPDFServer();
            if (logo?.data) {
                this.pdf.addImage(logo.data, logo.type.toUpperCase(), this.margin, 15, 50, 25, undefined, 'FAST');
            } else {
                this.addTextLogo();
            }
        } catch {
            this.addTextLogo();
        }

        // Company Header Right
        this.pdf.setFontSize(14);
        this.pdf.setFont('helvetica', 'bold');
        this.pdf.setTextColor(220, 38, 38);
        this.pdf.text(COMPANY_INFO.name, this.pageWidth - this.margin, 20, { align: 'right' });

        this.pdf.setFontSize(9);
        this.pdf.setFont('helvetica', 'normal');
        this.pdf.setTextColor(0, 0, 0);
        const addressLines = this.pdf.splitTextToSize(COMPANY_INFO.address, 85);
        let y = 27;
        addressLines.forEach(l => { this.pdf.text(l, this.pageWidth - this.margin, y, { align: 'right' }); y += 4; });

        this.pdf.text(`W: ${COMPANY_INFO.website} | ${COMPANY_INFO.phone}`, this.pageWidth - this.margin, y, { align: 'right' });
        this.pdf.text(`${COMPANY_INFO.gst} | ${COMPANY_INFO.pan}`, this.pageWidth - this.margin, y + 4, { align: 'right' });

        if (title) {
            this.pdf.setFontSize(18);
            this.pdf.setFont('helvetica', 'bold');
            this.pdf.setTextColor(31, 41, 55);
            this.pdf.text(title, this.pageWidth / 2, 52, { align: 'center' });
        }
    }

    private addTextLogo() {
        const textLogo = getTextLogo();
        this.pdf.setFontSize(24);
        this.pdf.setTextColor(textLogo.color.r, textLogo.color.g, textLogo.color.b);
        this.pdf.text(textLogo.mainText, this.margin, 25);
    }

    protected addFooter() {
        const footerY = this.pageHeight - 15;
        this.pdf.setDrawColor(200);
        this.pdf.line(this.margin, footerY - 5, this.pageWidth - this.margin, footerY - 5);
        this.pdf.setFontSize(8);
        this.pdf.setTextColor(100);
        this.pdf.text(`${COMPANY_INFO.name} | ${COMPANY_INFO.address}`, this.pageWidth / 2, footerY, { align: 'center' });
        this.pdf.text(`${COMPANY_INFO.website} | ${COMPANY_INFO.email}`, this.pageWidth / 2, footerY + 4, { align: 'center' });
    }

    protected addTable(headers: string[], widths: number[], rows: any[][], yPos: number): number {
        this.pdf.setFillColor(220, 38, 38);
        this.pdf.setTextColor(255);
        this.pdf.setFont('helvetica', 'bold');
        this.pdf.rect(this.margin, yPos, this.contentWidth, 8, 'F');

        let x = this.margin;
        headers.forEach((h, i) => {
            this.pdf.text(h, x + 2, yPos + 6);
            x += widths[i];
        });

        let currentY = yPos + 8;
        this.pdf.setTextColor(0);
        this.pdf.setFont('helvetica', 'normal');

        rows.forEach((row, i) => {
            if (i % 2 === 1) {
                this.pdf.setFillColor(245, 245, 245);
                this.pdf.rect(this.margin, currentY, this.contentWidth, 8, 'F');
            }
            x = this.margin;
            row.forEach((cell, ci) => {
                this.pdf.text(String(cell), x + 2, currentY + 6);
                x += widths[ci];
            });
            currentY += 8;
        });

        return currentY;
    }

    public get instance(): jsPDF {
        return this.pdf;
    }
}

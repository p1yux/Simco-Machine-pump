/**
 * Server-side PDF Generator for email attachments
 * Uses server-side image loading instead of browser-based methods
 */

import jsPDF from 'jspdf';
import { loadImageAsBase64Server, loadMultipleImagesAsBase64Server } from './imageUtils.server';
import { getLogoForPDFServer, getTextLogo } from './logoUtils.server';

// Company details
const COMPANY_INFO = {
  name: "SIMCO SODA FOUNTAINS PVT.LTD.",
  address: "Shop no 1, Ground Floor, Dhanlaxmi Complex, Kewdawadi Main Road, Rajkot,Gujarat",
  website: "www.sodamachinepump.com",
  phone: "Ph: 9825950600",
  email: "E-mail: sales@nuert.in",
  gst: "GST No.: 24AAWCS0263NTZS",
  pan: "PAN: AAWCS0263N"
};

const TERMS_CONDITIONS = [
  "100 % Advance Payment Against Proforma Invoice.",
  "Goods once sold will not be taken back or exchanged.",
  "Our responsibility ceases soon after the goods leave from our premises.",
  "Packing & Forwarding charges will not be extra at the time of delivery, it will be bared by simco soda fountains pvt. ltd.",
  "6 TO 8 Weeks on receipt of your purchase order with advance payment as per our Payment terms.",
  "Insurance Will be covered by simco soda fountains pvt. ltd.",
  "Transport At your risk. (In case of loss or damage in product)",
  "Subject to Rajkot Jurisdiction."
];

export class QuotePDFGeneratorServer {
  pdf: jsPDF | null;
  pageWidth: number;
  pageHeight: number;
  margin: number;
  contentWidth: number;
  loadedImages: Map<string, string | null>;

  constructor() {
    this.pdf = null;
    this.pageWidth = 210;
    this.pageHeight = 297;
    this.margin = 20;
    this.contentWidth = this.pageWidth - (this.margin * 2);
    this.loadedImages = new Map();
  }

  async generateQuotePDF(quote) {
    this.pdf = new jsPDF('p', 'mm', 'a4');
    
    try {
      console.log('[Server] Starting PDF generation for quote:', quote.id);
      
      // Preload all images using server-side method
      console.log('[Server] Preloading images...');
      await this.preloadImagesServer(quote);
      
      // Page 1: Main quote page
      await this.createMainQuotePage(quote);
      
      // Individual item pages
      for (let i = 0; i < quote.items.length; i++) {
        console.log(`[Server] Creating page for item ${i + 1}:`, quote.items[i].name);
        this.pdf.addPage();
        await this.createItemPage(quote.items[i], i + 1);
      }
      
      // Terms & Conditions page
      this.pdf.addPage();
      this.createTermsPage();
      
      console.log('[Server] PDF generation completed successfully');
      return this.pdf;
    } catch (error) {
      console.error('[Server] Error generating PDF:', error);
      throw error;
    }
  }

  async preloadImagesServer(quote) {
    try {
      console.log('[Server] Preloading images using server-side fetch...');
      this.loadedImages = new Map();
      
      // Collect all unique image URLs
      const imageUrls = [];
      quote.items.forEach(item => {
        if (item.image) {
          imageUrls.push(item.image);
        }
      });
      
      console.log(`[Server] Found ${imageUrls.length} images to preload`);
      
      if (imageUrls.length === 0) {
        console.log('[Server] No images to load');
        return;
      }
      
      // Load all images using server-side method
      this.loadedImages = await loadMultipleImagesAsBase64Server(imageUrls);
      
      const successCount = Array.from(this.loadedImages.values()).filter(v => v !== null).length;
      console.log(`[Server] Image preloading completed. Loaded ${successCount}/${imageUrls.length} images successfully.`);
      
    } catch (error) {
      console.error('[Server] Error in preloadImagesServer:', error);
      this.loadedImages = new Map();
    }
  }

  async createMainQuotePage(quote) {
    await this.addHeader();
    let yPos = 60;
    yPos = this.addQuoteDetails(quote, yPos);
    yPos = this.addItemsTable(quote, yPos);
    this.addFooter();
  }

  async addHeader() {
    // Try to load and add the actual logo
    try {
      const logo = await getLogoForPDFServer();
      
      if (logo && logo.data) {
        console.log('[Server] Adding logo to PDF, type:', logo.type);
        
        // Set maximum dimensions for logo
        const maxLogoWidth = 50;  // Maximum width in mm
        const maxLogoHeight = 25; // Maximum height in mm
        
        // Create a temporary image to get actual dimensions
        // For server-side, we'll use a reasonable aspect ratio
        // Most logos are wider than tall, so we'll use max width and calculate height
        let logoWidth = maxLogoWidth;
        let logoHeight = maxLogoHeight;
        
        // Add the logo image with proper dimensions (no stretching)
        if (logo.type === 'png') {
          this.pdf.addImage(logo.data, 'PNG', this.margin, 15, logoWidth, logoHeight, undefined, 'FAST');
        } else if (logo.type === 'svg') {
          this.pdf.addImage(logo.data, 'SVG', this.margin, 15, logoWidth, logoHeight, undefined, 'FAST');
        }
        console.log('[Server] Logo added successfully');
      } else {
        throw new Error('Logo not available');
      }
    } catch (error) {
      console.warn('[Server] Could not load logo, using text fallback:', error.message);
      
      // Fallback to text-based logo
      const textLogo = getTextLogo();
      this.pdf.setFontSize(24);
      this.pdf.setTextColor(textLogo.color.r, textLogo.color.g, textLogo.color.b);
      this.pdf.setFont('helvetica', 'bold');
      this.pdf.text(textLogo.mainText, this.margin, 25);
      
      this.pdf.setFontSize(10);
      this.pdf.setTextColor(0, 0, 0);
      this.pdf.setFont('helvetica', 'normal');
      this.pdf.text(textLogo.subText, this.margin, 32);
      this.pdf.text(textLogo.tagline, this.margin, 37);
    }
    
    // Company name and details on the right
    this.pdf.setFontSize(14);
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.setTextColor(220, 38, 38);
    this.pdf.text(COMPANY_INFO.name, this.pageWidth - this.margin - 5, 20, { align: 'right' });
    
    this.pdf.setFontSize(9);
    this.pdf.setFont('helvetica', 'normal');
    
    const addressLines = this.pdf.splitTextToSize(COMPANY_INFO.address, 85);
    let yPos = 27;
    addressLines.forEach((line) => {
      this.pdf.text(line, this.pageWidth - this.margin - 5, yPos, { align: 'right' });
      yPos += 4;
    });
    
    this.pdf.text(`W: ${COMPANY_INFO.website} | ${COMPANY_INFO.phone}`, this.pageWidth - this.margin - 5, yPos, { align: 'right' });
    yPos += 4;
    this.pdf.text(`${COMPANY_INFO.gst} | ${COMPANY_INFO.pan}`, this.pageWidth - this.margin - 5, yPos, { align: 'right' });
  }

  addQuoteDetails(quote, startY) {
    let yPos = startY;
    
    this.pdf.setDrawColor(0, 0, 0);
    this.pdf.setLineWidth(0.5);
    this.pdf.rect(this.margin, yPos, this.contentWidth * 0.6, 30);
    this.pdf.rect(this.margin + (this.contentWidth * 0.6), yPos, this.contentWidth * 0.4, 30);
    
    this.pdf.setFontSize(10);
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.setTextColor(0, 0, 0);
    this.pdf.text('To:', this.margin + 5, yPos + 8);
    
    this.pdf.setFont('helvetica', 'normal');
    let customerYPos = yPos + 12;
    
    if (quote.contact.fullName) {
      this.pdf.setFont('helvetica', 'bold');
      this.pdf.text('Name:', this.margin + 5, customerYPos);
      this.pdf.setFont('helvetica', 'normal');
      this.pdf.text(quote.contact.fullName, this.margin + 25, customerYPos);
      customerYPos += 4;
    }
    
    if (quote.contact.company) {
      this.pdf.setFont('helvetica', 'bold');
      this.pdf.text('Company:', this.margin + 5, customerYPos);
      this.pdf.setFont('helvetica', 'normal');
      this.pdf.text(quote.contact.company, this.margin + 25, customerYPos);
      customerYPos += 4;
    }
    
    if (quote.contact.email) {
      this.pdf.setFont('helvetica', 'bold');
      this.pdf.text('Email:', this.margin + 5, customerYPos);
      this.pdf.setFont('helvetica', 'normal');
      this.pdf.text(quote.contact.email, this.margin + 25, customerYPos);
      customerYPos += 4;
    }
    
    if (quote.contact.address) {
      this.pdf.setFont('helvetica', 'bold');
      this.pdf.text('Address:', this.margin + 5, customerYPos);
      this.pdf.setFont('helvetica', 'normal');
      const addressLines = this.pdf.splitTextToSize(quote.contact.address, 70);
      addressLines.forEach((line, index) => {
        this.pdf.text(line, this.margin + 25, customerYPos + (index * 3));
      });
    }
    
    const rightBoxX = this.margin + (this.contentWidth * 0.6) + 5;
    const rightBoxWidth = (this.contentWidth * 0.4) - 10;
    
    const quoteInfo = [
      ['Quotation No:', quote.id || 'Q-001'],
      ['Date:', new Date().toLocaleDateString()],
      ['Contact No.:', quote.contact.phone || '']
    ];
    
    quoteInfo.forEach((info, index) => {
      this.pdf.setFont('helvetica', 'bold');
      this.pdf.text(info[0], rightBoxX, yPos + 8 + (index * 6));
      this.pdf.setFont('helvetica', 'normal');
      const valueText = this.pdf.splitTextToSize(info[1], rightBoxWidth - 35);
      this.pdf.text(valueText[0], rightBoxX + 35, yPos + 8 + (index * 6));
    });
    
    return yPos + 40;
  }

  addItemsTable(quote, startY) {
    let yPos = startY;
    
    this.pdf.setFillColor(220, 38, 38);
    this.pdf.setTextColor(255, 255, 255);
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.setFontSize(10);
    
    const colWidths = [15, 80, 30, 20, 25];
    const headers = ['#', 'ITEMS', 'UNIT PRICE', 'QTY', 'TOTAL'];
    
    this.pdf.rect(this.margin, yPos, this.contentWidth, 8, 'F');
    
    let xPos = this.margin;
    headers.forEach((header, index) => {
      this.pdf.text(header, xPos + 2, yPos + 6);
      xPos += colWidths[index];
    });
    
    yPos += 8;
    
    this.pdf.setTextColor(0, 0, 0);
    this.pdf.setFont('helvetica', 'normal');
    this.pdf.setFontSize(9);
    
    let subtotal = 0;
    
    quote.items.forEach((item, index) => {
      const itemTotal = (item.price || 0) * (item.quantity || 1);
      subtotal += itemTotal;
      
      xPos = this.margin;
      const rowData = [
        (index + 1).toString(),
        item.name || item.title || 'Item',
        item.price ? `${item.price.toLocaleString()}` : '',
        (item.quantity || 1).toString(),
        `${itemTotal.toLocaleString()}`
      ];
      
      if (index % 2 === 1) {
        this.pdf.setFillColor(245, 245, 245);
        this.pdf.rect(this.margin, yPos, this.contentWidth, 8, 'F');
      }
      
      rowData.forEach((data, colIndex) => {
        this.pdf.text(data, xPos + 2, yPos + 6);
        xPos += colWidths[colIndex];
      });
      
      yPos += 8;
    });
    
    yPos += 10;
    const gst = subtotal * 0.18;
    const grandTotal = subtotal + gst;
    
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.text('Subtotal :', this.pageWidth - this.margin - 60, yPos);
    this.pdf.text(`${subtotal.toLocaleString()}`, this.pageWidth - this.margin - 25, yPos);
    
    yPos += 6;
    this.pdf.text('IGST (18%) :', this.pageWidth - this.margin - 60, yPos);
    this.pdf.text(`${gst.toLocaleString()}`, this.pageWidth - this.margin - 25, yPos);
    
    yPos += 8;
    this.pdf.setTextColor(220, 38, 38);
    this.pdf.setFontSize(12);
    this.pdf.text('Grand Total :', this.pageWidth - this.margin - 60, yPos);
    this.pdf.text(`${grandTotal.toLocaleString()}`, this.pageWidth - this.margin - 25, yPos);
    
    return yPos + 15;
  }

  async createItemPage(item, itemNumber) {
    await this.addHeader();
    
    let yPos = 60;
    
    this.pdf.setFillColor(220, 38, 38);
    this.pdf.setTextColor(255, 255, 255);
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.setFontSize(12);
    this.pdf.rect(this.margin, yPos, this.contentWidth, 10, 'F');
    this.pdf.text(`${itemNumber}) ${item.name || item.title || 'ITEM'}`, this.margin + 5, yPos + 7);
    
    yPos += 20;
    
    this.pdf.setTextColor(0, 0, 0);
    this.pdf.setFontSize(14);
    this.pdf.text('General Details', this.margin, yPos);
    yPos += 10;
    
    if (item.parameters && item.parameters.length > 0) {
      this.pdf.setFillColor(240, 240, 240);
      this.pdf.setFont('helvetica', 'bold');
      this.pdf.setFontSize(10);
      
      this.pdf.rect(this.margin, yPos, 15, 8, 'F');
      this.pdf.rect(this.margin + 15, yPos, 80, 8, 'F');
      this.pdf.rect(this.margin + 95, yPos, 75, 8, 'F');
      
      this.pdf.text('#', this.margin + 2, yPos + 6);
      this.pdf.text('Parameter', this.margin + 17, yPos + 6);
      this.pdf.text('Value', this.margin + 97, yPos + 6);
      
      yPos += 8;
      
      this.pdf.setFont('helvetica', 'normal');
      this.pdf.setFontSize(9);
      
      item.parameters.forEach((param, index) => {
        if (param.parameter && param.value) {
          this.pdf.setDrawColor(200, 200, 200);
          this.pdf.rect(this.margin, yPos, 15, 6);
          this.pdf.rect(this.margin + 15, yPos, 80, 6);
          this.pdf.rect(this.margin + 95, yPos, 75, 6);
          
          this.pdf.text((index + 1).toString(), this.margin + 2, yPos + 4);
          this.pdf.text(param.parameter, this.margin + 17, yPos + 4);
          this.pdf.text(param.value, this.margin + 97, yPos + 4);
          
          yPos += 6;
        }
      });
    }
    
    yPos += 15;
    
    this.pdf.setFontSize(14);
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.text('Features', this.margin, yPos);
    yPos += 10;
    
    const defaultFeatures = [
      "They Present All The Advantages Of Rotary Vane Pumps Combined With Magnetic Drive.",
      "There Is No Metal-metal Contact, All Energy Consumption And Friction Are Reduced To A Minimum For Increased Reliability And Life.",
      "Due To Their Great Application Versatility, As Well As Our Standard Models, Magnetic Drive Pumps Can Be Customised According To The Client's Needs."
    ];
    
    this.pdf.setFont('helvetica', 'normal');
    this.pdf.setFontSize(9);
    
    defaultFeatures.forEach((feature, index) => {
      this.pdf.text(`${index + 1}.`, this.margin, yPos);
      const lines = this.pdf.splitTextToSize(feature, this.contentWidth - 10);
      this.pdf.text(lines, this.margin + 8, yPos);
      yPos += lines.length * 4 + 2;
    });
    
    yPos += 10;
    
    this.pdf.setFontSize(14);
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.setTextColor(0, 0, 0);
    this.pdf.text('Product Image', this.margin, yPos);
    yPos += 10;
    
    await this.addProductImageServer(item, yPos);
    
    this.addFooter();
  }

  async addProductImageServer(item, yPos) {
    const imageWidth = this.contentWidth;
    const imageHeight = 60;
    
    try {
      if (item.image && this.loadedImages.has(item.image)) {
        const base64Data = this.loadedImages.get(item.image);
        
        if (base64Data) {
          console.log('[Server] Using preloaded image for:', item.name);
          
          let format = 'JPEG';
          if (base64Data.includes('data:image/png')) {
            format = 'PNG';
          } else if (base64Data.includes('data:image/webp')) {
            format = 'WEBP';
          }
          
          this.pdf.addImage(base64Data, format, this.margin, yPos, imageWidth, imageHeight);
          console.log(`[Server] Successfully added ${format} image to PDF for:`, item.name);
          return;
        }
      }
      
      console.log('[Server] Using placeholder for:', item.name);
      this.addImagePlaceholder(yPos, imageWidth, imageHeight, item.name || 'Product Image');
      
    } catch (error) {
      console.error('[Server] Error adding product image:', error);
      this.addImagePlaceholder(yPos, imageWidth, imageHeight, item.name || 'Product Image');
    }
  }

  addImagePlaceholder(yPos, width, height, itemName) {
    this.pdf.setDrawColor(200, 200, 200);
    this.pdf.setFillColor(250, 250, 250);
    this.pdf.rect(this.margin, yPos, width, height, 'FD');
    
    this.pdf.setFontSize(10);
    this.pdf.setTextColor(150, 150, 150);
    this.pdf.text(itemName || 'Product Image', this.pageWidth / 2 - 15, yPos + height / 2);
  }

  createTermsPage() {
    let yPos = 60;
    
    this.pdf.setFontSize(16);
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.setTextColor(0, 0, 0);
    this.pdf.text('Terms & Conditions :', this.margin, yPos);
    yPos += 15;
    
    this.pdf.setFontSize(10);
    this.pdf.setFont('helvetica', 'normal');
    
    TERMS_CONDITIONS.forEach((term) => {
      this.pdf.text(`- ${term}`, this.margin, yPos);
      const lines = this.pdf.splitTextToSize(`- ${term}`, this.contentWidth);
      yPos += lines.length * 5;
    });
    
    yPos += 20;
    
    this.pdf.setFontSize(16);
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.setTextColor(220, 38, 38);
    this.pdf.text('Thank You', this.margin, yPos);
    
    yPos += 8;
    this.pdf.setFontSize(10);
    this.pdf.setTextColor(0, 0, 0);
    this.pdf.setFont('helvetica', 'normal');
    this.pdf.text('We Look Forward To Do Business With You.', this.margin, yPos);

    yPos += 30;
    this.pdf.setFontSize(10);
    this.pdf.text('Simco Soda Fountains', this.pageWidth - this.margin - 50, yPos);
    this.pdf.text('Pvt.Ltd.', this.pageWidth - this.margin - 50, yPos + 5);
    
    yPos += 15;
    this.pdf.setFontSize(12);
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.setTextColor(220, 38, 38);
    this.pdf.text('We Welcome Any Query Regarding This Quotation.', this.pageWidth / 2 - 60, yPos);
    
    this.addFooter();
  }

  addFooter() {
    const footerY = this.pageHeight - 15;
    
    this.pdf.setDrawColor(0, 0, 0);
    this.pdf.setLineWidth(0.5);
    this.pdf.line(this.margin, footerY - 5, this.pageWidth - this.margin, footerY - 5);
    
    this.pdf.setFontSize(8);
    this.pdf.setTextColor(0, 0, 0);
    this.pdf.setFont('helvetica', 'normal');
    
    const footerText = `${COMPANY_INFO.name} | ${COMPANY_INFO.address}`;
    const footerText2 = `${COMPANY_INFO.website} | ${COMPANY_INFO.phone} | ${COMPANY_INFO.email}`;
    
    this.pdf.text(footerText, this.pageWidth / 2 - 80, footerY);
    this.pdf.text(footerText2, this.pageWidth / 2 - 60, footerY + 4);
  }

  getPDFBlob() {
    if (this.pdf) {
      return this.pdf.output('blob');
    }
    return null;
  }
}

/**
 * Generate PDF blob for email attachment (server-side)
 * @param {object} quote - Quote data
 * @returns {Promise<Blob>} - PDF blob
 */
export async function getQuotePDFBlobServer(quote) {
  const generator = new QuotePDFGeneratorServer();
  await generator.generateQuotePDF(quote);
  return generator.getPDFBlob();
}

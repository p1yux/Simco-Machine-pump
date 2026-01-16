import { zohoService, ZohoLeadData, ZohoLeadItemRow } from '@/services/zoho.service';
import { sendEmail } from '@/lib/mailer';

/**
 * Senior Engineer Note:
 * This service orchestrates complex workflows that involve multiple external systems.
 * It ensures that failures in one system (e.g., Zoho) don't silently break the 
 * entire process while providing enough logging for debugging.
 */

export class LeadWorkflowService {
    /**
     * Orchestrates the complete workflow for a new request/lead:
     * 1. Create lead in Zoho CRM
     * 2. Send confirmation email to client
     */
    static async processNewRequest(data: {
        fullName: string;
        email: string;
        phone?: string;
        company?: string;
        requestText: string;
        items: any[];
        requestId: string;
    }) {
        const { fullName, email, phone, company, requestText, items, requestId } = data;

        // 1. Prepare Zoho Data
        const [fName, ...lNameParts] = fullName.trim().split(" ");
        const lName = lNameParts.join(" ") || fName;
        const fNameReal = lNameParts.length > 0 ? fName : "N/A";

        const zohoItems: ZohoLeadItemRow[] = items.map(item => ({
            Item_Type: item.type,
            Item_ID: item.id,
            Item_Name: item.name || item.title,
            Item_Title: item.title,
            Item_Unit_Price: item.price,
            Item_Quantity: 1,
            Technology: item.technology,
        }));

        const leadData: ZohoLeadData = {
            First_Name: fNameReal,
            Last_Name: lName,
            Email: email.trim(),
            Phone: phone?.trim(),
            Company: company?.trim() || "Individual",
            Description: `Request: ${requestText.trim()}`,
            Lead_Source: "Website",
            Request_ID: requestId,
            Contact_Full_Name: fullName.trim(),
            Request_Items: zohoItems
        };

        let zohoId = null;

        // 2. Execute Zoho Sync (Non-blocking for email)
        try {
            const result = await zohoService.createLead(leadData);
            zohoId = result.data?.[0]?.details?.id;
            console.log(`[Workflow] Zoho Lead created: ${zohoId}`);
        } catch (error) {
            console.error('[Workflow] Zoho lead creation failed:', error);
        }

        // 3. Send Confirmation Email
        try {
            await this.sendConfirmationEmail(fullName, email, requestText, items);
            console.log(`[Workflow] Confirmation email sent to: ${email}`);
        } catch (error) {
            console.error('[Workflow] Email delivery failed:', error);
        }

        return { zohoId };
    }

    private static async sendConfirmationEmail(fullName: string, email: string, text: string, items: any[]) {
        // Shared template logic could be moved to a dedicated templates file in a real Google-scale app
        const emailHTML = `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto; border: 1px solid #eee; padding: 20px;">
        <h2 style="color: #1a1a1a;">SIMCO SODA FOUNTAINS PVT LTD</h2>
        <p>Dear ${fullName},</p>
        <p>Your request (<b>${text.substring(0, 50)}...</b>) has been received.</p>
        <p>Our engineering team will review it and get back to you shortly.</p>
        <hr>
        <small>Ref: Engineering Support Team</small>
      </div>
    `;

        return sendEmail({
            to: email,
            subject: 'Request Received - Simco Soda Fountains Pvt Ltd',
            html: emailHTML,
        });
    }
}

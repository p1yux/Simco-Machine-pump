export interface ZohoLeadItemRow {
    Item_Type?: string;              // pump / accessory
    Item_ID?: string;
    Item_Name?: string;
    Item_Title?: string;
    Item_Image_URL?: string;
    Item_Unit_Price?: number;
    Item_Quantity?: number;
    Item_Total_Price?: number;

    // Parameters raw + structured
    Item_Parameters_JSON?: string;   // JSON string of parameters[]
    Flow_Rate?: string;              // e.g. "500 L/h"
    Technology?: string;             // e.g. "magnetic-drive"

    [key: string]: any;
}

export interface ZohoLeadData {
    // Required core fields (Zoho standard)
    First_Name: string;
    Last_Name: string;
    Email: string;
    Company: string;

    // Contact & lead info (standard + custom)
    Lead_Owner?: string;
    Phone?: string;
    Mobile?: string;
    Fax?: string;
    Website?: string;
    Lead_Status?: string;
    Lead_Source?: string;
    Rating?: string;
    Secondary_Email?: string;

    // Address Information (flattened from Address block)
    Address?: string;          // full address if you store as one string
    Street?: string;
    City?: string;
    State?: string;
    Zip_Code?: string;
    Country?: string;

    // Request meta
    Request_ID: string;
    Contact_Full_Name: string;
    Request_Status?: string;
    Items_JSON?: string;
    Created_At?: string;       // ISO datetime
    Updated_At?: string;       // ISO datetime

    // Items as subform
    Request_Items?: ZohoLeadItemRow[];

    // Allow additional dynamic fields if needed
    [key: string]: any;
}

// Senior Engineer Note: Centralized Zoho CRM Service
// Implements token caching and robust error handling for industrial-grade integration.

export enum ZohoModule {
    LEADS = 'Leads',
    CONTACTS = 'Contacts',
    DEALS = 'Deals'
}

class ZohoService {
    private readonly baseUrl = process.env.ZOHO_API_BASE_URL || 'https://www.zohoapis.com/crm/v2';
    private readonly accountsUrl = process.env.ZOHO_ACCOUNTS_URL || 'https://accounts.zoho.com/oauth/v2/token';

    // Memory cache for tokens to prevent excessive OAuth calls within the same process lifecycle
    private accessToken: string | null = null;
    private tokenExpiry: number = 0;

    private get config() {
        return {
            clientId: process.env.ZOHO_CLIENT_ID,
            clientSecret: process.env.ZOHO_CLIENT_SECRET,
            refreshToken: process.env.ZOHO_REFRESH_TOKEN,
        };
    }

    /**
     * Retrieves a valid access token, refreshing if necessary.
     */
    private async getAccessToken(): Promise<string> {
        const now = Date.now();
        // Buffer of 5 minutes before actual expiry
        if (this.accessToken && now < (this.tokenExpiry - 300000)) {
            return this.accessToken;
        }

        const { clientId, clientSecret, refreshToken } = this.config;
        if (!clientId || !clientSecret || !refreshToken) {
            throw new Error('Zoho CRM credentials incomplete in .env');
        }

        try {
            const response = await fetch(this.accountsUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams({
                    grant_type: 'refresh_token',
                    client_id: clientId,
                    client_secret: clientSecret,
                    refresh_token: refreshToken,
                }),
            });

            const data = await response.json();
            if (!response.ok) throw new Error(`Token Refresh Failed: ${data.error}`);

            this.accessToken = data.access_token;
            // Zoho tokens typically last 1 hour (3600 seconds)
            this.tokenExpiry = now + (data.expires_in * 1000);

            return this.accessToken!;
        } catch (error) {
            console.error('[ZohoService] Auth Error:', error);
            throw error;
        }
    }

    private async request(endpoint: string, options: RequestInit = {}) {
        const token = await this.getAccessToken();
        const url = `${this.baseUrl}${endpoint}`;

        const response = await fetch(url, {
            ...options,
            headers: {
                ...options.headers,
                'Authorization': `Zoho-oauthtoken ${token}`,
                'Content-Type': 'application/json',
            }
        });

        if (response.status === 204) return { data: [] }; // No Content

        const result = await response.json();
        if (!response.ok) {
            console.error(`[ZohoService] API Error: ${url}`, JSON.stringify(result));
            throw new Error(result.message || 'Zoho API Failure');
        }
        return result;
    }

    async createLead(leadData: ZohoLeadData) {
        return this.request('/Leads', {
            method: 'POST',
            body: JSON.stringify({
                data: [leadData],
                trigger: ['approval', 'workflow', 'blueprint'],
            })
        });
    }

    async searchRecord(module: ZohoModule | string, criteria: string) {
        const result = await this.request(`/${module}/search?criteria=${encodeURIComponent(criteria)}`);
        return result.data || [];
    }

    async updateRecord(module: ZohoModule | string, recordId: string, data: any) {
        const result = await this.request(`/${module}/${recordId}`, {
            method: 'PUT',
            body: JSON.stringify({ data: [data] })
        });
        return result.data?.[0];
    }
}

export const zohoService = new ZohoService();

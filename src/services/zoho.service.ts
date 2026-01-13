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

class ZohoService {
    private readonly baseUrl = process.env.ZOHO_API_BASE_URL || 'https://www.zohoapis.com/crm/v2';
    private readonly accountsUrl = process.env.ZOHO_ACCOUNTS_URL || 'https://accounts.zoho.com/oauth/v2/token';

    private get config() {
        return {
            clientId: process.env.ZOHO_CLIENT_ID,
            clientSecret: process.env.ZOHO_CLIENT_SECRET,
            refreshToken: process.env.ZOHO_REFRESH_TOKEN,
        };
    }

    /**
     * Refreshes the Zoho access token using the refresh token from environment variables.
     */
    private async getAccessToken(): Promise<string> {
        const { clientId, clientSecret, refreshToken } = this.config;

        if (!clientId || !clientSecret || !refreshToken) {
            throw new Error('Zoho CRM credentials (Client ID, Client Secret, Refresh Token) are not fully configured in environment variables.');
        }

        try {
            console.log('Refreshing Zoho access token...');
            const response = await fetch(this.accountsUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: new URLSearchParams({
                    grant_type: 'refresh_token',
                    client_id: clientId,
                    client_secret: clientSecret,
                    refresh_token: refreshToken,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                console.error('Zoho Token Refresh Error Response:', JSON.stringify(data, null, 2));
                throw new Error(`Failed to refresh Zoho access token: ${data.error || 'Unknown error'} - ${JSON.stringify(data)}`);
            }

            if (!data.access_token) {
                console.error('Zoho Token Refresh Response missing access_token:', JSON.stringify(data, null, 2));
                throw new Error('Zoho access token not found in refresh response.');
            }

            console.log('Zoho access token refreshed successfully.');
            return data.access_token;
        } catch (error) {
            console.error('Error in getAccessToken:', error);
            throw error;
        }
    }

    /**
     * Creates a new Lead in Zoho CRM.
     * @param leadData The lead information to be sent to Zoho CRM.
     * @returns The result from the Zoho CRM API.
     */
    async createLead(leadData: ZohoLeadData) {
        // Validate required fields based on the new interface
        if (!leadData.Last_Name || !leadData.First_Name || !leadData.Email || !leadData.Company || !leadData.Request_ID || !leadData.Contact_Full_Name) {
            throw new Error('First_Name, Last_Name, Email, Company, Request_ID, and Contact_Full_Name are required fields for Zoho Leads.');
        }

        try {
            const accessToken = await this.getAccessToken();
            const url = `${this.baseUrl}/Leads`;

            console.log(`Sending lead to Zoho: ${url}`);

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Authorization': `Zoho-oauthtoken ${accessToken}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    data: [leadData],
                    trigger: ['approval', 'workflow', 'blueprint'], // Triggers specified CRM actions
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                // Detailed error logging
                console.error('Zoho CRM API Error Response:', JSON.stringify(result, null, 2));
                throw new Error(result.message || 'Failed to communicate with Zoho CRM API');
            }

            // Zoho CRM returns a status code for each record in the 'data' array
            const recordResult = result.data?.[0];
            if (recordResult?.status === 'error') {
                throw new Error(`Zoho CRM Lead creation failed: ${recordResult.message || 'Unknown error'}. Details: ${JSON.stringify(recordResult.details)}`);
            }

            return result;
        } catch (error) {
            console.error('Error in createLead service:', error);
            throw error;
        }
    }
}

export const zohoService = new ZohoService();

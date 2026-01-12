export interface ZohoLead {
    Last_Name: string;
    First_Name?: string;
    Email: string;
    Company?: string;
    Phone?: string;
    Description?: string;
    Lead_Source?: string;
    Designation?: string;
    Lead_Status?: string;
    Industry?: string;
    State?: string;
    Country?: string;
    [key: string]: any; // Allow for custom fields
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

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(`Failed to refresh Zoho access token: ${JSON.stringify(errorData)}`);
            }

            const data = await response.json();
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
    async createLead(leadData: ZohoLead) {
        if (!leadData.Last_Name) {
            throw new Error('Last_Name is a required field for Zoho Leads.');
        }

        try {
            const accessToken = await this.getAccessToken();

            const response = await fetch(`${this.baseUrl}/Leads`, {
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

import { NextResponse } from 'next/server';
import { zohoService } from '@/services/zoho.service';

export async function POST(request: Request) {
    try {
        const { zohoId, requestId, status, data } = await request.json();

        let recordId = zohoId;

        // If we don't have zohoId but have requestId, try to find it
        if (!recordId && requestId) {
            console.log('Searching for Zoho Lead with Request_ID:', requestId);
            const searchResult = await zohoService.searchRecord('Leads', `(Request_ID:equals:${requestId})`);
            if (searchResult && searchResult.length > 0) {
                recordId = searchResult[0].id;
            }
        }

        if (!recordId) {
            return NextResponse.json({ error: 'Zoho Record ID not found' }, { status: 404 });
        }

        // Prepare update data
        const updateData = {
            ...data,
            Lead_Status: status || data?.Lead_Status,
        };

        console.log(`Updating Zoho Lead ${recordId} with status: ${status}`);
        const result = await zohoService.updateRecord('Leads', recordId, updateData);

        return NextResponse.json({ success: true, data: result });
    } catch (error: any) {
        console.error('API Error updating Zoho Lead:', error);
        return NextResponse.json(
            { error: 'Failed to update Zoho CRM', message: error.message },
            { status: 500 }
        );
    }
}

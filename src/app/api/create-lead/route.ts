import { NextResponse } from 'next/server';
import { zohoService, ZohoLeadData, ZohoLeadItemRow } from '@/services/zoho.service';

export async function POST(request: Request) {
  try {
    const rawData = await request.json();

    // Mapping raw data to ZohoLeadData structure
    // Ensure First_Name, Last_Name, Email, and Company are present as required by the service
    if (!rawData.Last_Name || !rawData.First_Name || !rawData.Email || !rawData.Company) {
      return NextResponse.json(
        { error: 'Missing required fields: First_Name, Last_Name, Email, and Company' },
        { status: 400 }
      );
    }

    // Generate Request_ID if not provided
    const requestId = rawData.Request_ID || `REQ-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;

    // Construct Contact_Full_Name if not provided
    const contactFullName = rawData.Contact_Full_Name || `${rawData.First_Name} ${rawData.Last_Name}`.trim();

    // Generate a Zoho-compliant datetime string (ISO 8601 without milliseconds)
    const toZohoDateTime = (dateStr?: string) => {
      const date = dateStr ? new Date(dateStr) : new Date();
      // Zoho often prefers YYYY-MM-DDTHH:mm:ss+HH:mm or at least no milliseconds
      return date.toISOString().split('.')[0] + '+05:30';
    };

    const leadData: ZohoLeadData = {
      ...rawData,
      Request_ID: requestId,
      Contact_Full_Name: contactFullName,
      Created_At: toZohoDateTime(rawData.Created_At),
      Updated_At: toZohoDateTime(),
    };

    // If there are items in the raw data, we can move them to Request_Items if they are not already there
    // This depends on how the frontend sends items. 
    // If the frontend sends 'items' we map them to ZohoLeadItemRow format.
    if (rawData.items && Array.isArray(rawData.items) && !leadData.Request_Items) {
      leadData.Request_Items = rawData.items.map((item: any): ZohoLeadItemRow => ({
        Item_Type: item.type,
        Item_ID: item.id,
        Item_Name: item.name,
        Item_Title: item.title,
        Item_Image_URL: item.imageUrl,
        Item_Unit_Price: item.unitPrice,
        Item_Quantity: item.quantity || 1,
        Item_Total_Price: (item.unitPrice || 0) * (item.quantity || 1),
        Item_Parameters_JSON: item.parameters ? JSON.stringify(item.parameters) : undefined,
        Flow_Rate: item.flowRate,
        Technology: item.technology,
      }));
    }

    // Use the Zoho service to create the lead
    const result = await zohoService.createLead(leadData);

    return NextResponse.json(
      { message: 'Lead created successfully', data: result, requestId },
      { status: 201 }
    );

  } catch (error: any) {
    console.error('API Error creating lead:', error);

    const statusCode = error.message?.includes('Missing') || error.message?.includes('required') ? 400 : 500;

    return NextResponse.json(
      {
        error: 'Failed to create lead in Zoho CRM',
        message: error.message || 'Internal server error'
      },
      { status: statusCode }
    );
  }
}
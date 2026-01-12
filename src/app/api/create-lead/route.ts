import { NextResponse } from 'next/server';
import { zohoService } from '@/services/zoho.service';

export async function POST(request: Request) {
  try {
    const leadData = await request.json();

    // Validate required fields (Zoho requires Last_Name, we often want Email too)
    if (!leadData.Last_Name || !leadData.Email) {
      return NextResponse.json(
        { error: 'Missing required fields: Last_Name and Email' },
        { status: 400 }
      );
    }

    // Use the Zoho service to create the lead
    const result = await zohoService.createLead(leadData);

    return NextResponse.json(
      { message: 'Lead created successfully', data: result },
      { status: 201 }
    );

  } catch (error: any) {
    console.error('API Error creating lead:', error);

    // Check if it's a validation error or something else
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
import { NextResponse } from 'next/server';

// Zoho CRM API configuration
const ZOHO_API_BASE = 'https://www.zohoapis.com/crm/v2';
const ZOHO_CLIENT_ID = process.env.ZOHO_CLIENT_ID;
const ZOHO_CLIENT_SECRET = process.env.ZOHO_CLIENT_SECRET;
const ZOHO_REFRESH_TOKEN = process.env.ZOHO_REFRESH_TOKEN;

// Function to get access token
async function getAccessToken() {
  const response = await fetch('https://accounts.zoho.com/oauth/v2/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      client_id: ZOHO_CLIENT_ID,
      client_secret: ZOHO_CLIENT_SECRET,
      refresh_token: ZOHO_REFRESH_TOKEN,
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to refresh access token');
  }

  const data = await response.json();
  return data.access_token;
}

export async function POST(request: Request) {
  try {
    const leadData = await request.json();

    // Validate required fields
    if (!leadData.Last_Name || !leadData.Email) {
      return NextResponse.json(
        { error: 'Missing required fields: Last_Name and Email' },
        { status: 400 }
      );
    }

    // Get access token
    const accessToken = await getAccessToken();

    // Create lead in Zoho CRM
    const response = await fetch(`${ZOHO_API_BASE}/Leads`, {
      method: 'POST',
      headers: {
        'Authorization': `Zoho-oauthtoken ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        data: [leadData], // Zoho expects an array
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Zoho API error:', errorData);
      return NextResponse.json(
        { error: 'Failed to create lead in Zoho CRM', details: errorData },
        { status: response.status }
      );
    }

    const result = await response.json();

    return NextResponse.json(
      { message: 'Lead created successfully', data: result },
      { status: 201 }
    );

  } catch (error) {
    console.error('Error creating lead:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
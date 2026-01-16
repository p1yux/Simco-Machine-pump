import { NextResponse } from 'next/server';
import { LeadWorkflowService } from '@/services/leadWorkflow.service';

export async function POST(request: Request) {
  try {
    const rawData = await request.json();
    const { fullName, email, phone, company, request: requestText, items, requestId } = rawData;

    if (!fullName || !email) {
      return NextResponse.json({ error: 'Missing identity fields' }, { status: 400 });
    }

    // Orchestrate external integrations: Zoho CRM + Client Email
    const result = await LeadWorkflowService.processNewRequest({
      fullName,
      email,
      phone,
      company,
      requestText,
      items: items || [],
      requestId: requestId || `REQ-${Date.now()}`
    });

    return NextResponse.json({
      success: true,
      zohoId: result.zohoId,
      message: 'Inquiry processed successfully'
    });

  } catch (error: any) {
    console.error('[API create-lead] Error:', error);
    return NextResponse.json(
      { error: 'Internal system error', details: error.message },
      { status: 500 }
    );
  }
}
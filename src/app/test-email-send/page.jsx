'use client';

import { useState } from 'react';

export default function TestEmailSend() {
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null);

  const testQuote = {
    id: 'QN-0057',
    contact: {
      fullName: 'Kaushik',
      email: 'test@example.com', // Change this to your test email
      company: 'Test Company',
      phone: '+91 9876543210',
      address: 'Test Address, City, State'
    },
    items: [
      {
        name: 'Magnetic Drive Pump',
        price: 25000,
        quantity: 2,
        image: null,
        parameters: [
          { parameter: 'Flow Rate', value: '10 LPM' },
          { parameter: 'Pressure', value: '5 Bar' }
        ]
      },
      {
        name: 'Rotary Vane Pump',
        price: 5000,
        quantity: 1,
        image: null,
        parameters: []
      }
    ],
    status: 'draft',
    createdAt: new Date()
  };

  const handleTestSend = async () => {
    setSending(true);
    setResult(null);

    try {
      const response = await fetch('/api/send-quote-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(testQuote),
      });

      const data = await response.json();

      if (response.ok) {
        setResult({ success: true, message: 'Email sent successfully!' });
      } else {
        setResult({ success: false, message: data.error || 'Failed to send email' });
      }
    } catch (error) {
      setResult({ success: false, message: error.message });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Test Email Sending</h1>
        
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-semibold mb-4">Test Quote Details</h2>
          <div className="space-y-2 text-sm">
            <p><strong>Quote ID:</strong> {testQuote.id}</p>
            <p><strong>Customer:</strong> {testQuote.contact.fullName}</p>
            <p><strong>Email:</strong> {testQuote.contact.email}</p>
            <p><strong>Items:</strong> {testQuote.items.length}</p>
            <p className="text-red-600 font-semibold">
              ⚠️ Change the email address in the code to your test email before sending!
            </p>
          </div>
        </div>

        <button
          onClick={handleTestSend}
          disabled={sending}
          className="w-full bg-gray-900 text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {sending ? 'Sending Email...' : 'Send Test Email'}
        </button>

        {result && (
          <div className={`mt-6 p-4 rounded-lg ${result.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            <p className="font-semibold">{result.success ? '✓ Success' : '✗ Error'}</p>
            <p className="text-sm mt-1">{result.message}</p>
          </div>
        )}

        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-semibold mb-2">Email Configuration</h3>
          <div className="text-sm space-y-1">
            <p><strong>Server:</strong> {process.env.NEXT_PUBLIC_EMAIL_SERVER || 'smtp.gmail.com'}</p>
            <p><strong>Port:</strong> {process.env.NEXT_PUBLIC_EMAIL_PORT || '465'}</p>
            <p><strong>From:</strong> {process.env.NEXT_PUBLIC_EMAIL_FROM || 'nuert.india@gmail.com'}</p>
            <p className="text-xs text-gray-600 mt-2">
              Note: Email credentials are stored securely in .env.local
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

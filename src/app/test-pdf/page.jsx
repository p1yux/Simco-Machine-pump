'use client';

import { useState } from 'react';
import { generateQuotePDF } from '@/lib/pdfGenerator';
import { extractFirebaseStoragePath } from '@/lib/imageUtils';

// Sample quote data for testing
const sampleQuote = {
  id: 'Q-001',
  contact: {
    fullName: 'John Doe',
    company: 'ABC Manufacturing Ltd.',
    email: 'john.doe@abcmanufacturing.com',
    phone: '+91 9876543210',
    address: '123 Industrial Area, Phase 2, Rajkot, Gujarat - 360001'
  },
  items: [
    {
      type: 'pump',
      id: 'pump-001',
      name: 'MAGNETICALLY COUPLED PUMPS',
      title: 'MAG-PRG 8 SXE',
      image: 'https://firebasestorage.googleapis.com/v0/b/simco-soda.firebasestorage.app/o/pumps%2F1766385213246_download.webp?alt=media&token=4749c36e-8730-41d9-a5f8-7ad80ebd3bc2', // Real Firebase URL for testing
      price: 25000,
      quantity: 1,
      totalPrice: 25000,
      parameters: [
        { parameter: 'Materials Used For The Body Of The Pump', value: 'Stainless steel' },
        { parameter: 'The Pump Can Be Equipped With', value: 'A normal by-pass valve' },
        { parameter: 'Available Gaskets And Mechanical Seals', value: 'EPDM' },
        { parameter: 'Currently Available Flow Rates: [ L/h At 1450rpm ]', value: '800 L/H' },
        { parameter: 'MODEL', value: 'MAG-PRG 8 SXE' },
        { parameter: 'Warranty', value: '12 Months' }
      ]
    },
    {
      type: 'accessory',
      id: 'acc-001',
      name: 'Magnetically Coupled Motor & Fire Proof',
      title: 'Motor & Fire Proof System',
      image: '',
      price: 5000,
      quantity: 1,
      totalPrice: 5000,
      parameters: [
        { parameter: 'Type', value: 'Fire Proof Motor' },
        { parameter: 'Power Rating', value: '1 HP' },
        { parameter: 'Voltage', value: '220V / 440V' }
      ]
    },
    {
      type: 'accessory',
      id: 'acc-002',
      name: 'Adapter',
      title: 'Connection Adapter',
      image: '',
      price: 1500,
      quantity: 2,
      totalPrice: 3000,
      parameters: [
        { parameter: 'Material', value: 'Stainless Steel' },
        { parameter: 'Size', value: '1/2 inch' }
      ]
    },
    {
      type: 'accessory',
      id: 'acc-003',
      name: 'External Magnet',
      title: 'External Magnetic Drive',
      image: '',
      price: 2000,
      quantity: 1,
      totalPrice: 2000,
      parameters: [
        { parameter: 'Magnet Type', value: 'Neodymium' },
        { parameter: 'Strength', value: 'High Grade' }
      ]
    }
  ],
  status: 'draft',
  createdAt: new Date(),
  updatedAt: new Date()
};

export default function TestPDFPage() {
  const [generating, setGenerating] = useState(false);

  const handleGeneratePDF = async () => {
    setGenerating(true);
    try {
      await generateQuotePDF(sampleQuote);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Check console for details.');
    } finally {
      setGenerating(false);
    }
  };

  const testFirebaseSDK = async () => {
    console.log('=== Testing Firebase SDK ===');
    try {
      const { storage } = await import('@/lib/firebase');
      const { ref, getBlob } = await import('firebase/storage');
      
      console.log('Firebase storage instance:', storage);
      
      const testPath = 'pumps/1766385213246_download.webp';
      console.log('Testing with path:', testPath);
      
      const imageRef = ref(storage, testPath);
      console.log('Created reference:', imageRef);
      
      const blob = await getBlob(imageRef);
      console.log('Got blob:', blob.size, 'bytes, type:', blob.type);
      
      alert(`Firebase SDK test successful! Blob size: ${blob.size} bytes`);
    } catch (error) {
      console.error('Firebase SDK test failed:', error);
      alert(`Firebase SDK test failed: ${error.message}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white border-2 border-gray-900 p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">PDF Generation Test</h1>
          
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Firebase URL Test</h2>
            <div className="bg-gray-50 p-4 rounded border">
              <p><strong>Full URL:</strong></p>
              <p className="text-sm break-all text-gray-600 mb-2">{sampleQuote.items[0].image}</p>
              <p><strong>Expected Path:</strong> pumps/1766385213246_download.webp</p>
              <button
                onClick={testFirebaseSDK}
                className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 mr-2"
              >
                Test Firebase SDK
              </button>
              <button
                onClick={() => {
                  const testUrl = sampleQuote.items[0].image;
                  console.log('Testing path extraction...');
                  console.log('Full URL:', testUrl);
                  const extractedPath = extractFirebaseStoragePath(testUrl);
                  console.log('Extracted path:', extractedPath);
                  alert(`Extracted path: ${extractedPath}`);
                }}
                className="mt-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Test Path Extraction
              </button>
            </div>
          </div>
          
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Sample Quote Data</h2>
            <div className="bg-gray-50 p-4 rounded border">
              <p><strong>Customer:</strong> {sampleQuote.contact.fullName}</p>
              <p><strong>Company:</strong> {sampleQuote.contact.company}</p>
              <p><strong>Email:</strong> {sampleQuote.contact.email}</p>
              <p><strong>Items:</strong> {sampleQuote.items.length} items</p>
              <p><strong>Total Value:</strong> {sampleQuote.items.reduce((sum, item) => sum + item.totalPrice, 0).toLocaleString()}</p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Items in Quote</h2>
            <div className="space-y-4">
              {sampleQuote.items.map((item, index) => (
                <div key={index} className="border border-gray-200 p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.name}</h3>
                      <p className="text-sm text-gray-600">{item.title}</p>
                      <p className="text-xs text-gray-500 uppercase">{item.type}</p>
                      {item.image && (
                        <p className="text-xs text-green-600">✓ Has Firebase image</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{item.price.toLocaleString()} × {item.quantity}</p>
                      <p className="text-sm text-gray-600">Total: {item.totalPrice.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p><strong>Parameters:</strong> {item.parameters.length} specifications</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={handleGeneratePDF}
              disabled={generating}
              className="px-8 py-3 border-2 border-gray-900 bg-gray-900 text-white font-semibold hover:bg-gray-800 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {generating ? 'Generating PDF...' : 'Generate & Download PDF'}
            </button>
          </div>

          <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded">
            <h3 className="font-semibold text-blue-900 mb-2">PDF Structure</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Page 1: Main quote with customer details, items table, and totals</li>
              <li>• Page 2-{sampleQuote.items.length + 1}: Individual item pages with specifications and features</li>
              <li>• Last Page: Terms & conditions with company signature</li>
            </ul>
          </div>

          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded">
            <h3 className="font-semibold text-yellow-900 mb-2">Debug Info</h3>
            <p className="text-sm text-yellow-800">
              Check browser console for detailed Firebase image loading logs.
              Use "Test Path Extraction" button to verify URL parsing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
'use client';

import { useState } from 'react';
import { loadImageAsBase64 } from '@/lib/imageUtils';

export default function TestImageLoading() {
  const [testUrl, setTestUrl] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const testImageLoading = async () => {
    if (!testUrl) {
      setError('Please enter a Firebase Storage URL');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      console.log('Testing image loading for:', testUrl);
      const base64Data = await loadImageAsBase64(testUrl);
      
      if (base64Data) {
        setResult(base64Data);
        console.log('Image loaded successfully');
      } else {
        setError('Failed to load image - check console for details');
      }
    } catch (err) {
      console.error('Test error:', err);
      setError(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Firebase Image Loading Test
        </h1>
        
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-semibold mb-4">Test Image Loading</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Firebase Storage URL:
              </label>
              <input
                type="text"
                value={testUrl}
                onChange={(e) => setTestUrl(e.target.value)}
                placeholder="https://firebasestorage.googleapis.com/v0/b/your-project/o/pumps%2Fimage.webp?alt=media&token=..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <button
              onClick={testImageLoading}
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Loading...' : 'Test Image Loading'}
            </button>
          </div>
          
          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-800">{error}</p>
            </div>
          )}
        </div>
        
        {result && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Result</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Base64 Data (first 100 characters):
                </p>
                <code className="block p-2 bg-gray-100 rounded text-xs break-all">
                  {result.substring(0, 100)}...
                </code>
              </div>
              
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Preview:
                </p>
                <img
                  src={result}
                  alt="Loaded image"
                  className="max-w-md max-h-64 border border-gray-300 rounded"
                />
              </div>
            </div>
          </div>
        )}
        
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-md p-4">
          <h3 className="text-lg font-semibold text-yellow-800 mb-2">
            Instructions:
          </h3>
          <ol className="list-decimal list-inside space-y-1 text-yellow-700">
            <li>Get a Firebase Storage URL from your Firebase Console</li>
            <li>Paste it in the input field above</li>
            <li>Click "Test Image Loading" to see if it works</li>
            <li>Check the browser console for detailed logs</li>
            <li>If it fails, make sure you've deployed the storage.rules file</li>
          </ol>
          
          <div className="mt-4 p-3 bg-yellow-100 rounded">
            <p className="text-sm text-yellow-800">
              <strong>To deploy storage rules:</strong><br/>
              Run <code className="bg-yellow-200 px-1 rounded">firebase deploy --only storage</code> in your terminal
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
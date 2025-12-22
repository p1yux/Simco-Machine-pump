'use client';

import { useState, useEffect } from 'react';
import AdminLayout from '@/components/custom/admin/AdminLayout';
import RequestsList from '@/components/custom/admin/RequestsList';

const ADMIN_PASSWORD = 'simco2026'; // Same as other admin pages

export default function AdminRequestsPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const authStatus = sessionStorage.getItem('admin_authenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_authenticated', 'true');
      setError('');
    } else {
      setError('Incorrect password');
      setPassword('');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white border-2 border-gray-900 p-8 max-w-md w-full">
          <div className="mb-8">
            <div className="w-16 h-16 border-2 border-gray-900 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-gray-900">A</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 text-center mb-2">
              Admin Login
            </h1>
            <div className="w-16 h-px bg-gray-900 mx-auto" />
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-50 border-2 border-red-200">
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2 uppercase tracking-wider">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 text-gray-900 border-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors"
                placeholder="Enter admin password"
                autoFocus
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 border-2 border-gray-900 bg-gray-900 text-white hover:bg-gray-800 transition-colors font-medium"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <AdminLayout activeTab="requests">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Contact Requests
          </h1>
          <div className="w-16 h-px bg-gray-900" />
        </div>
      </div>

      <RequestsList />
    </AdminLayout>
  );
}



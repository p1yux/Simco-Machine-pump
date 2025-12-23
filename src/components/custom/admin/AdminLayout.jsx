'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function AdminLayout({ children, activeTab }) {
  const [showAddPump, setShowAddPump] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b-2 border-gray-900 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            {/* <Link href="/admin" className="flex items-center gap-3">
              <div className="w-11 h-11 border-2 border-gray-900 flex items-center justify-center">
                <span className="text-gray-900 font-bold text-lg">A</span>
              </div>
              <span className="text-xl font-semibold text-gray-900">Admin Panel</span>
            </Link> */}

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="/admin"
                className={`px-4 py-2 text-sm font-medium uppercase tracking-wider transition-colors ${
                  activeTab === 'pumps'
                    ? 'text-gray-900 border-b-2 border-gray-900'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Pumps
              </Link>
              <Link
                href="/admin/sectors"
                className={`px-4 py-2 text-sm font-medium uppercase tracking-wider transition-colors ${
                  activeTab === 'sectors'
                    ? 'text-gray-900 border-b-2 border-gray-900'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Sectors
              </Link>
              <Link
                href="/admin/requests"
                className={`px-4 py-2 text-sm font-medium uppercase tracking-wider transition-colors ${
                  activeTab === 'requests'
                    ? 'text-gray-900 border-b-2 border-gray-900'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Requests
              </Link>
              <Link
                href="/admin/quotes"
                className={`px-4 py-2 text-sm font-medium uppercase tracking-wider transition-colors ${
                  activeTab === 'quotes'
                    ? 'text-gray-900 border-b-2 border-gray-900'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Quotes
              </Link>
              <Link
                href="/admin/accessories"
                className={`px-4 py-2 text-sm font-medium uppercase tracking-wider transition-colors ${
                  activeTab === 'accessories'
                    ? 'text-gray-900 border-b-2 border-gray-900'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Accessories
              </Link>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                View Site
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}


'use client';

import { useEffect, useState } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import QuoteFormModal from './QuoteFormModal';

export default function RequestsList() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showQuoteModal, setShowQuoteModal] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const q = query(collection(db, 'requests'));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data() as any,
        }));
        // Sort by createdAt desc if available
        data.sort((a, b) => {
          const aTime = a.createdAt?.toMillis?.() || 0;
          const bTime = b.createdAt?.toMillis?.() || 0;
          return bTime - aTime;
        });
        setRequests(data);
      } catch (err) {
        console.error('Failed to load requests:', err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Loading requests...</p>
      </div>
    );
  }

  if (requests.length === 0) {
    return (
      <div className="text-center py-12 border-2 border-gray-200">
        <p className="text-gray-600 mb-2">No requests received yet.</p>
        <p className="text-sm text-gray-500">
          When a visitor submits the form in the contact section, it will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {requests.map((req) => {
        const date =
          req.createdAt?.toDate?.() instanceof Date
            ? req.createdAt.toDate()
            : null;

        return (
          <div
            key={req.id}
            className="bg-white border-2 border-gray-200 hover:border-gray-900 transition-colors p-6"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {req.fullName || 'Unknown contact'}
                </h3>
                {req.company && (
                  <p className="text-sm text-gray-600">{req.company}</p>
                )}
                <div className="mt-2 text-sm text-gray-700 space-y-1">
                  {req.email && (
                    <p>
                      <span className="font-medium">Email:</span> {req.email}
                    </p>
                  )}
                  {req.phone && (
                    <p>
                      <span className="font-medium">Phone:</span> {req.phone}
                    </p>
                  )}
                </div>
              </div>
              {date && (
                <div className="text-xs text-gray-500 md:text-right">
                  <p className="uppercase tracking-wider font-medium mb-1">
                    Submitted
                  </p>
                  <p>
                    {date.toLocaleDateString()} {date.toLocaleTimeString()}
                  </p>
                </div>
              )}
            </div>

            {/* Pumps selected */}
            {Array.isArray(req.pumpNames) && req.pumpNames.length > 0 && (
              <div className="mb-4">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                  Pumps selected
                </p>
                <div className="flex flex-wrap gap-2">
                  {req.pumpNames.map((name, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 text-xs bg-gray-100 text-gray-800 border border-gray-300"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Request text */}
            {req.request && (
              <div className="pt-4 border-t border-gray-200">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                  Request
                </p>
                <p className="text-sm text-gray-800 whitespace-pre-line">
                  {req.request}
                </p>
              </div>
            )}

            <div className="pt-4 flex flex-wrap gap-3">
              <button
                className="px-4 py-2 border-2 border-gray-900 bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800"
                onClick={() => {
                  setSelectedRequest(req);
                  setShowQuoteModal(true);
                }}
              >
                Make Quote
              </button>
            </div>
          </div>
        );
      })}

      {showQuoteModal && (
        <QuoteFormModal
          request={selectedRequest}
          onClose={() => setShowQuoteModal(false)}
          onSaved={() => setShowQuoteModal(false)}
          quote={null}
        />
      )}
    </div>
  );
}



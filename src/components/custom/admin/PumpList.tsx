'use client';

import { useState, useEffect } from 'react';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import Image from 'next/image';

export default function PumpList({ onEdit }) {
  const [pumps, setPumps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    loadPumps();
  }, []);

  const loadPumps = async () => {
    try {
      const pumpsSnapshot = await getDocs(collection(db, 'pumps'));
      const pumpsData = pumpsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data() as any,
      }));
      // Sort by createdAt descending (newest first)
      pumpsData.sort((a, b) => {
        const aTime = a.createdAt?.toMillis?.() || 0;
        const bTime = b.createdAt?.toMillis?.() || 0;
        return bTime - aTime;
      });
      setPumps(pumpsData);
    } catch (err) {
      console.error('Failed to load pumps:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (pumpId) => {
    if (!confirm('Are you sure you want to delete this pump?')) return;

    setDeleting(pumpId);
    try {
      await deleteDoc(doc(db, 'pumps', pumpId));
      setPumps(prev => prev.filter(p => p.id !== pumpId));
    } catch (err) {
      alert('Failed to delete pump');
    } finally {
      setDeleting(null);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Loading pumps...</p>
      </div>
    );
  }

  if (pumps.length === 0) {
    return (
      <div className="text-center py-12 border-2 border-gray-200">
        <p className="text-gray-600 mb-4">No pumps found.</p>
        <p className="text-sm text-gray-500">Click "Add Pump" to create your first pump.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {pumps.map(pump => {
        const mainImage = Array.isArray(pump.images) && pump.images.length > 0
          ? pump.images[0]
          : pump.image;

        return (
        <div
          key={pump.id}
          className="bg-white border-2 border-gray-200 hover:border-gray-900 transition-all duration-300 group"
        >
          {/* Image */}
          {mainImage && (
            <div className="relative aspect-video bg-gray-100 overflow-hidden">
              <Image
                src={mainImage}
                alt={pump.name || pump.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          )}

          {/* Content */}
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {pump.name || pump.title}
            </h3>
            {pump.title && pump.title !== pump.name && (
              <p className="text-sm text-gray-600 mb-3">{pump.title}</p>
            )}
            <p className="text-sm text-gray-600 line-clamp-2 mb-4">
              {pump.about}
            </p>

            {/* Sectors */}
            {pump.sectors && pump.sectors.length > 0 && (
              <div className="mb-4">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                  Sectors
                </p>
                <div className="flex flex-wrap gap-2">
                  {pump.sectors.map(sector => (
                    <span
                      key={sector}
                      className="px-2 py-1 text-xs bg-gray-100 text-gray-700 border border-gray-300"
                    >
                      {sector}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Flow Rates */}
            {pump.flowRates && pump.flowRates.length > 0 && (
              <div className="mb-4">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                  Flow Rates
                </p>
                <div className="flex flex-wrap gap-2">
                  {pump.flowRates.map((rate, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 text-xs bg-gray-50 text-gray-700 border border-gray-200"
                    >
                      {rate}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
              <a
                href={`/pumps-by-technology/${pump.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium text-center"
              >
                View
              </a>
              <button
                onClick={() => onEdit(pump)}
                className="flex-1 px-4 py-2 border-2 border-gray-900 bg-white text-gray-900 hover:bg-gray-900 hover:text-white transition-colors text-sm font-medium"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(pump.id)}
                disabled={deleting === pump.id}
                className="px-4 py-2 border-2 border-red-300 text-red-600 hover:bg-red-50 transition-colors text-sm font-medium disabled:opacity-50"
              >
                {deleting === pump.id ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )})}
    </div>
  );
}


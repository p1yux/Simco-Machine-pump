'use client';

import { useEffect, useState } from 'react';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import Image from 'next/image';

export default function AccessoriesList({ onEdit }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      const snap = await getDocs(collection(db, 'accessories'));
      const data = snap.docs.map((d) => ({ id: d.id, ...d.data() } as any));
      // Newest first if createdAt is present
      data.sort((a, b) => {
        const aTime = a.createdAt?.toMillis?.() || 0;
        const bTime = b.createdAt?.toMillis?.() || 0;
        return bTime - aTime;
      });
      setItems(data);
    } catch (err) {
      console.error('Failed to load accessories:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this accessory?')) return;
    setDeleting(id);
    try {
      await deleteDoc(doc(db, 'accessories', id));
      setItems((prev) => prev.filter((i) => i.id !== id));
    } catch (err) {
      alert('Failed to delete accessory');
    } finally {
      setDeleting(null);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Loading accessories...</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-12 border-2 border-gray-200">
        <p className="text-gray-600 mb-2">No accessories found.</p>
        <p className="text-sm text-gray-500">Click “Add Accessory” to create one.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => {
        const mainImage =
          Array.isArray(item.images) && item.images.length > 0
            ? item.images[0]
            : item.image;

        return (
          <div
            key={item.id}
            className="bg-white border-2 border-gray-200 hover:border-gray-900 transition-all duration-300 group"
          >
            {mainImage && (
              <div className="relative aspect-video bg-gray-100 overflow-hidden">
                <Image
                  src={mainImage}
                  alt={item.name || item.title}
                  fill
                  className="object-contain"
                />
              </div>
            )}

            <div className="p-6 space-y-3">
              <h3 className="text-xl font-bold text-gray-900">
                {item.name || item.title}
              </h3>
              {item.title && item.title !== item.name && (
                <p className="text-sm text-gray-600">{item.title}</p>
              )}
              {item.about && (
                <p className="text-sm text-gray-600 line-clamp-2">{item.about}</p>
              )}

              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <button
                  onClick={() => onEdit(item)}
                  className="flex-1 px-4 py-2 border-2 border-gray-900 bg-white text-gray-900 hover:bg-gray-900 hover:text-white transition-colors text-sm font-medium"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  disabled={deleting === item.id}
                  className="px-4 py-2 border-2 border-red-300 text-red-600 hover:bg-red-50 transition-colors text-sm font-medium disabled:opacity-50"
                >
                  {deleting === item.id ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}



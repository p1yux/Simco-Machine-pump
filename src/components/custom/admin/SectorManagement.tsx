'use client';

import { useState, useEffect } from 'react';
import { collection, getDocs, doc, updateDoc, addDoc, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { pumpTypes } from '@/data/pumpData';

export default function SectorManagement() {
  const [selectedSector, setSelectedSector] = useState('');
  const [sectorData, setSectorData] = useState({
    title: '',
    about: '',
    usecases: '',
  });
  const [pumpsInSector, setPumpsInSector] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (selectedSector) {
      loadSectorData();
      loadPumpsInSector();
    }
  }, [selectedSector]);

  const loadSectorData = async () => {
    setLoading(true);
    try {
      // In a real app, you'd fetch from Firestore
      // For now, we'll use the hardcoded data structure
      const sector = pumpTypes.find(p => p.slug === selectedSector);
      if (sector) {
        // Try to load from Firestore
        const sectorDoc = await getDocs(
          query(collection(db, 'sectors'), where('slug', '==', selectedSector))
        );
        
        if (!sectorDoc.empty) {
          const data = sectorDoc.docs[0].data() as any;
          setSectorData({
            title: data.title || sector.name,
            about: data.about || sector.description,
            usecases: data.usecases || '',
          });
        } else {
          setSectorData({
            title: sector.name,
            about: sector.description,
            usecases: '',
          });
        }
      }
    } catch (err) {
      setError('Failed to load sector data');
    } finally {
      setLoading(false);
    }
  };

  const loadPumpsInSector = async () => {
    try {
      const pumpsSnapshot = await getDocs(collection(db, 'pumps'));
      const pumps = pumpsSnapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() as any }))
        .filter(pump => pump.sectors && pump.sectors.includes(selectedSector));
      setPumpsInSector(pumps);
    } catch (err) {
      console.error('Failed to load pumps:', err);
    }
  };

  const handleSave = async () => {
    if (!selectedSector) {
      setError('Please select a sector');
      return;
    }

    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const { addDoc } = await import('firebase/firestore');
      
      // Check if sector document exists
      const sectorDoc = await getDocs(
        query(collection(db, 'sectors'), where('slug', '==', selectedSector))
      );

      const sectorDataToSave = {
        slug: selectedSector,
        title: sectorData.title.trim(),
        about: sectorData.about.trim(),
        usecases: sectorData.usecases.trim(),
        updatedAt: new Date(),
      };

      if (!sectorDoc.empty) {
        // Update existing
        await updateDoc(doc(db, 'sectors', sectorDoc.docs[0].id), sectorDataToSave);
      } else {
        // Create new document
        await addDoc(collection(db, 'sectors'), {
          ...sectorDataToSave,
          createdAt: new Date(),
        });
      }

      setSuccess('Sector information saved successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to save sector data');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      {/* <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Sector Management</h1>
        <div className="w-16 h-px bg-gray-900" />
      </div> */}

      {/* Sector Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-900 mb-3 uppercase tracking-wider">
          Select Sector
        </label>
        <select
          value={selectedSector}
          onChange={(e) => setSelectedSector(e.target.value)}
          className="w-full md:w-96 px-4 py-3 text-gray-900 border-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors bg-white"
        >
          <option value="">-- Select a sector --</option>
          {pumpTypes.map(pump => (
            <option key={pump.slug} value={pump.slug}>
              {pump.name}
            </option>
          ))}
        </select>
      </div>

      {selectedSector && (
        <>
          {/* Messages */}
          {error && (
            <div className="p-4 bg-red-50 border-2 border-red-200">
              <p className="text-red-800">{error}</p>
            </div>
          )}
          {success && (
            <div className="p-4 bg-green-50 border-2 border-green-200">
              <p className="text-green-800">{success}</p>
            </div>
          )}

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading sector data...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Form */}
              <div className="lg:col-span-2 space-y-6">
                {/* Sector Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2 uppercase tracking-wider">
                    Sector Title *
                  </label>
                  <input
                    type="text"
                    value={sectorData.title}
                    onChange={(e) => setSectorData(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-4 py-3 text-gray-900 border-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors"
                  />
                </div>

                {/* About */}
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2 uppercase tracking-wider">
                    About *
                  </label>
                  <textarea
                    value={sectorData.about}
                    onChange={(e) => setSectorData(prev => ({ ...prev, about: e.target.value }))}
                    rows={6}
                    className="w-full px-4 py-3 text-gray-900 border-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Use Cases */}
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2 uppercase tracking-wider">
                    Use Cases
                  </label>
                  <textarea
                    value={sectorData.usecases}
                    onChange={(e) => setSectorData(prev => ({ ...prev, usecases: e.target.value }))}
                    rows={6}
                    placeholder="Enter use cases, one per line..."
                    className="w-full px-4 py-3 text-gray-900 border-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Save Button */}
                <div className="pt-6 border-t-2 border-gray-200">
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="px-8 py-3 border-2 border-gray-900 bg-gray-900 text-white hover:bg-gray-800 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {saving ? 'Saving...' : 'Save Sector Information'}
                  </button>
                </div>
              </div>

              {/* Right Column - Pumps in Sector */}
              <div className="lg:col-span-1">
                <div className="bg-white border-2 border-gray-200 p-6 sticky top-24">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 uppercase tracking-tight">
                    Pumps in This Sector
                  </h3>
                  {pumpsInSector.length === 0 ? (
                    <p className="text-sm text-gray-500">No pumps assigned to this sector yet.</p>
                  ) : (
                    <ul className="space-y-2">
                      {pumpsInSector.map(pump => (
                        <li key={pump.id} className="text-sm text-gray-700 border-b border-gray-100 pb-2">
                          {pump.name || pump.title}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}


'use client';

import { useState } from 'react';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { collection, addDoc, updateDoc, doc } from 'firebase/firestore';
import { db, storage } from '@/lib/firebase';

export default function AddAccessoryForm({ onClose, editingAccessory = null }) {
  const [formData, setFormData] = useState({
    name: editingAccessory?.name || '',
    title: editingAccessory?.title || '',
    about: editingAccessory?.about || '',
    images: editingAccessory?.images || (editingAccessory?.image ? [editingAccessory.image] : []),
    newImages: [],
  });
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImagesChange = (e) => {
    const files = Array.from(e.target.files || []);
    setFormData((prev) => ({ ...prev, newImages: files }));
  };

  const uploadImage = async (file) => {
    const imageRef = ref(storage, `accessories/${Date.now()}_${file.name}`);
    await uploadBytes(imageRef, file);
    return getDownloadURL(imageRef);
  };

  const moveImage = (fromIndex, toIndex) => {
    setFormData((prev) => {
      const images = [...(prev.images || [])];
      if (
        fromIndex < 0 ||
        toIndex < 0 ||
        fromIndex >= images.length ||
        toIndex >= images.length
      ) {
        return prev;
      }
      const temp = images[fromIndex];
      images[fromIndex] = images[toIndex];
      images[toIndex] = temp;
      return { ...prev, images };
    });
  };

  const moveImageLeft = (idx) => {
    if (idx === 0) return;
    moveImage(idx, idx - 1);
  };

  const moveImageRight = (idx) => {
    if (!formData.images || idx === formData.images.length - 1) return;
    moveImage(idx, idx + 1);
  };

  const removeExistingImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: (prev.images || []).filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setUploading(true);
    try {
      if (!formData.name || !formData.title || !formData.about) {
        throw new Error('Please fill in all required fields');
      }

      const existingImages = Array.isArray(formData.images) ? formData.images : [];
      let uploadedImageUrls = [];
      if (formData.newImages && formData.newImages.length > 0) {
        uploadedImageUrls = await Promise.all(formData.newImages.map(uploadImage));
      }

      const allImages = [...existingImages, ...uploadedImageUrls];
      const primaryImage = allImages[0] || editingAccessory?.image || '';

      const data = {
        name: formData.name.trim(),
        title: formData.title.trim(),
        about: formData.about.trim(),
        image: primaryImage,
        images: allImages,
        createdAt: editingAccessory ? editingAccessory.createdAt : new Date(),
        updatedAt: new Date(),
      };

      if (editingAccessory) {
        await updateDoc(doc(db, 'accessories', editingAccessory.id), data);
        setSuccess('Accessory updated successfully!');
      } else {
        await addDoc(collection(db, 'accessories'), data);
        setSuccess('Accessory added successfully!');
      }

      if (!editingAccessory) {
        setFormData({
          name: '',
          title: '',
          about: '',
          images: [],
          newImages: [],
        });
      }

      setTimeout(() => {
        if (typeof window !== 'undefined') window.location.reload();
        onClose();
      }, 1200);
    } catch (err) {
      setError(err.message || 'Failed to save accessory');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white border-2 border-gray-900 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              {editingAccessory ? 'Edit Accessory' : 'Add Accessory'}
            </h2>
            <button
              onClick={onClose}
              className="w-10 h-10 border-2 border-gray-900 flex items-center justify-center hover:bg-gray-900 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 text-red-800 text-sm">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-6 p-4 bg-green-50 border-2 border-green-200 text-green-800 text-sm">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Images */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2 uppercase tracking-wider">
                Images
              </label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImagesChange}
                className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:border-2 file:border-gray-900 file:bg-white file:text-gray-900 hover:file:bg-gray-900 hover:file:text-white transition-colors"
              />
              {formData.images && formData.images.length > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {formData.images.map((url, idx) => (
                    <div
                      key={idx}
                      className="relative w-full pt-[100%] border-2 border-gray-200 overflow-hidden bg-gray-50 flex items-center justify-center"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={url}
                        alt={`Accessory image ${idx + 1}`}
                        className="absolute inset-0 w-full h-full object-contain p-1"
                      />
                      {idx === 0 && (
                        <div className="absolute top-1 left-1 px-2 py-0.5 bg-gray-900 text-white text-[10px] uppercase tracking-wider">
                          Cover
                        </div>
                      )}
                      <div className="absolute bottom-1 left-1 right-1 flex items-center justify-between gap-1">
                        <button
                          type="button"
                          onClick={() => moveImageLeft(idx)}
                          disabled={idx === 0}
                          className="w-7 h-7 flex items-center justify-center border border-gray-700 bg-white text-gray-800 text-xs disabled:opacity-40"
                          title="Move left"
                        >
                          ◀
                        </button>
                        <button
                          type="button"
                          onClick={() => removeExistingImage(idx)}
                          className="w-7 h-7 flex items-center justify-center border border-red-400 bg-white text-red-600 text-xs"
                          title="Remove"
                        >
                          ×
                        </button>
                        <button
                          type="button"
                          onClick={() => moveImageRight(idx)}
                          disabled={idx === formData.images.length - 1}
                          className="w-7 h-7 flex items-center justify-center border border-gray-700 bg-white text-gray-800 text-xs disabled:opacity-40"
                          title="Move right"
                        >
                          ▶
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {formData.newImages && formData.newImages.length > 0 && (
                <p className="mt-2 text-xs text-gray-500">
                  {formData.newImages.length} new image(s) will be uploaded.
                </p>
              )}
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2 uppercase tracking-wider">
                Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 text-gray-900 border-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors"
              />
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2 uppercase tracking-wider">
                Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 text-gray-900 border-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors"
              />
            </div>

            {/* About */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2 uppercase tracking-wider">
                About *
              </label>
              <textarea
                name="about"
                value={formData.about}
                onChange={handleInputChange}
                required
                rows={4}
                className="w-full px-4 py-3 text-gray-900 border-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors resize-none"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-4 pt-6 border-t-2 border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={uploading}
                className="px-6 py-3 border-2 border-gray-900 bg-gray-900 text-white hover:bg-gray-800 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {uploading ? 'Saving...' : editingAccessory ? 'Update Accessory' : 'Add Accessory'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}



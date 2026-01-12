"use client";

import { useState, useEffect } from "react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import {
  collection,
  addDoc,
  updateDoc,
  doc,
  getDocs,
} from "firebase/firestore";
import { db, storage } from "@/lib/firebase";
import { pumpTypes, pumpTechnologies } from "@/data/pumpData";

export default function AddPumpForm({ onClose, editingPump = null }) {
  const [formData, setFormData] = useState({
    name: editingPump?.name || "",
    title: editingPump?.title || "",
    about: editingPump?.about || "",
    sectors: editingPump?.sectors || [],
    flowRates: editingPump?.flowRates || [""],
    // Multiple images support
    images:
      editingPump?.images || (editingPump?.image ? [editingPump.image] : []),
    newImages: [], // File objects to upload
    technologySlug: editingPump?.technologySlug || "",
  });
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [existingPumps, setExistingPumps] = useState([]);
  const [imageSearchTerm, setImageSearchTerm] = useState("");
  const [showRecommendations, setShowRecommendations] = useState(false);

  useEffect(() => {
    fetchExistingPumps();
  }, []);

  const fetchExistingPumps = async () => {
    try {
      const pumpsSnapshot = await getDocs(collection(db, "pumps"));
      const pumpsData = pumpsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as any),
      }));
      setExistingPumps(pumpsData);
    } catch (err) {
      console.error("Failed to fetch existing pumps:", err);
    }
  };

  const availableSectors = pumpTypes.map((pump) => ({
    value: pump.slug,
    label: pump.name,
  }));

  const availableTechnologies = pumpTechnologies.map((tech) => ({
    value: tech.slug,
    label: tech.title || tech.name,
  }));

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSectorChange = (sectorSlug) => {
    setFormData((prev) => ({
      ...prev,
      sectors: prev.sectors.includes(sectorSlug)
        ? prev.sectors.filter((s) => s !== sectorSlug)
        : [...prev.sectors, sectorSlug],
    }));
  };

  const handleFlowRateChange = (index, value) => {
    const newFlowRates = [...formData.flowRates];
    newFlowRates[index] = value;
    setFormData((prev) => ({ ...prev, flowRates: newFlowRates }));
  };

  const addFlowRate = () => {
    setFormData((prev) => ({ ...prev, flowRates: [...prev.flowRates, ""] }));
  };

  const removeFlowRate = (index) => {
    setFormData((prev) => ({
      ...prev,
      flowRates: prev.flowRates.filter((_, i) => i !== index),
    }));
  };

  const handleImagesChange = (e) => {
    const files = Array.from(e.target.files || []);
    setFormData((prev) => ({
      ...prev,
      newImages: files,
    }));
  };

  const reuseImage = (url) => {
    if (formData.images.includes(url)) {
      setError("This image is already added.");
      return;
    }
    setFormData((prev) => ({
      ...prev,
      images: [...(prev.images || []), url],
    }));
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

  const moveImageLeft = (index) => {
    if (index === 0) return;
    moveImage(index, index - 1);
  };

  const moveImageRight = (index) => {
    if (!formData.images || index === formData.images.length - 1) return;
    moveImage(index, index + 1);
  };

  const removeExistingImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: (prev.images || []).filter((_, i) => i !== index),
    }));
  };

  const uploadImage = async (file) => {
    const imageRef = ref(storage, `pumps/${Date.now()}_${file.name}`);
    await uploadBytes(imageRef, file);
    const url = await getDownloadURL(imageRef);
    return url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setUploading(true);

    try {
      // Validate
      if (!formData.name || !formData.title || !formData.about) {
        throw new Error("Please fill in all required fields");
      }
      if (formData.sectors.length === 0) {
        throw new Error("Please select at least one sector");
      }
      if (!formData.technologySlug) {
        throw new Error("Please select a technology");
      }
      if (formData.flowRates.filter((rate) => rate.trim()).length === 0) {
        throw new Error("Please add at least one flow rate");
      }

      // Upload any new images
      const existingImages = Array.isArray(formData.images)
        ? formData.images
        : [];
      let uploadedImageUrls = [];

      if (formData.newImages && formData.newImages.length > 0) {
        uploadedImageUrls = await Promise.all(
          formData.newImages.map((file) => uploadImage(file))
        );
      }

      const allImages = [...existingImages, ...uploadedImageUrls];
      const primaryImage = allImages[0] || editingPump?.image || "";

      // Prepare data
      const pumpData = {
        name: formData.name.trim(),
        title: formData.title.trim(),
        about: formData.about.trim(),
        sectors: formData.sectors,
        flowRates: formData.flowRates.filter((rate) => rate.trim()),
        technologySlug: formData.technologySlug,
        image: primaryImage, // keep single image for backward compatibility
        images: allImages,
        createdAt: editingPump
          ? editingPump.createdAt || new Date()
          : new Date(),
        updatedAt: new Date(),
      };

      // Save to Firestore
      if (editingPump) {
        await updateDoc(doc(db, "pumps", editingPump.id), pumpData);
        setSuccess("Pump updated successfully!");
      } else {
        await addDoc(collection(db, "pumps"), pumpData);
        setSuccess("Pump added successfully!");
      }

      // Reset form if not editing
      if (!editingPump) {
        setFormData({
          name: "",
          title: "",
          about: "",
          sectors: [],
          flowRates: [""],
          images: [],
          newImages: [],
          technologySlug: "",
        });
      }

      // Reload the page to refresh the pump list
      setTimeout(() => {
        if (typeof window !== "undefined") {
          window.location.reload();
        }
        onClose();
      }, 1500);
    } catch (err) {
      setError(err.message || "Failed to save pump");
    } finally {
      setUploading(false);
    }
  };

  const filteredPumpsForImages = existingPumps.filter(
    (p) =>
      p.name?.toLowerCase().includes(imageSearchTerm.toLowerCase()) ||
      p.title?.toLowerCase().includes(imageSearchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white border-2 border-gray-900 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              {editingPump ? "Edit Pump" : "Add New Pump"}
            </h2>
            <button
              onClick={onClose}
              className="w-10 h-10 border-2 border-gray-900 flex items-center justify-center hover:bg-gray-900 hover:text-white transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Messages */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border-2 border-red-200">
              <p className="text-red-800">{error}</p>
            </div>
          )}
          {success && (
            <div className="mb-6 p-4 bg-green-50 border-2 border-green-200">
              <p className="text-green-800">{success}</p>
            </div>
          )}

          {/* Technology Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-900 mb-2 uppercase tracking-wider">
              Technology *
            </label>
            <select
              value={formData.technologySlug}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  technologySlug: e.target.value,
                }))
              }
              className="w-full px-4 py-3 text-gray-900 border-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors bg-white"
              required
            >
              <option value="">Select technology</option>
              {availableTechnologies.map((tech) => (
                <option key={tech.value} value={tech.value}>
                  {tech.label}
                </option>
              ))}
            </select>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Image Upload */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-900 uppercase tracking-wider">
                  Pump Images
                </label>
                <button
                  type="button"
                  onClick={() => setShowRecommendations(!showRecommendations)}
                  className="text-xs font-bold text-gray-900 underline underline-offset-4 hover:text-gray-600"
                >
                  {showRecommendations
                    ? "Hide Recommendations"
                    : "Reuse Existing Images"}
                </button>
              </div>

              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImagesChange}
                className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:border-2 file:border-gray-900 file:bg-white file:text-gray-900 hover:file:bg-gray-900 hover:file:text-white transition-colors"
              />

              {/* Recommendations Section */}
              {showRecommendations && (
                <div className="mt-4 p-4 border-2 border-gray-900 bg-gray-50 space-y-4">
                  <div className="flex items-center gap-3">
                    <input
                      type="text"
                      placeholder="Search existing pumps..."
                      value={imageSearchTerm}
                      onChange={(e) => setImageSearchTerm(e.target.value)}
                      className="flex-1 px-3 py-2 text-sm border-2 border-gray-200 focus:border-gray-900 outline-none"
                    />
                  </div>

                  <div className="max-h-60 overflow-y-auto">
                    {filteredPumpsForImages.length > 0 ? (
                      <div className="grid grid-cols-5 gap-2">
                        {Array.from(
                          new Set(
                            filteredPumpsForImages.flatMap((p) =>
                              Array.isArray(p.images)
                                ? p.images
                                : p.image
                                ? [p.image]
                                : []
                            )
                          )
                        ).map((imgUrl, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => reuseImage(imgUrl)}
                            className={`relative pt-[100%] border-2 ${
                              formData.images.includes(imgUrl)
                                ? "border-green-500 ring-2 ring-green-200"
                                : "border-gray-200"
                            } hover:border-gray-900 transition-all bg-white group`}
                            title="Click to reuse this image"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={imgUrl}
                              alt=""
                              className="absolute inset-0 w-full h-full object-contain p-1"
                            />
                            {formData.images.includes(imgUrl) && (
                              <div className="absolute top-0 right-0 bg-green-500 text-white p-0.5 z-10">
                                <svg
                                  className="w-2.5 h-2.5"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={3}
                                    d="M5 13l4 4L19 7"
                                  />
                                </svg>
                              </div>
                            )}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <span className="text-[8px] text-white font-bold uppercase">
                                Reuse
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-gray-500 italic">
                        No images found.
                      </p>
                    )}
                  </div>
                </div>
              )}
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
                        alt={`Pump image ${idx + 1}`}
                        className="absolute inset-0 w-full h-full object-contain p-1"
                      />

                      {/* Cover badge */}
                      {idx === 0 && (
                        <div className="absolute top-1 left-1 px-2 py-0.5 bg-gray-900 text-white text-[10px] uppercase tracking-wider">
                          Cover
                        </div>
                      )}

                      {/* Controls */}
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

            {/* Pump Name */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2 uppercase tracking-wider">
                Pump Name *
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

            {/* Pump Title */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2 uppercase tracking-wider">
                Pump Title *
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

            {/* Sectors Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2 uppercase tracking-wider">
                Sectors * (Select Multiple)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 border-2 border-gray-200 p-4">
                {availableSectors.map((sector) => (
                  <label
                    key={sector.value}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={formData.sectors.includes(sector.value)}
                      onChange={() => handleSectorChange(sector.value)}
                      className="w-4 h-4 border-2 border-gray-900 text-gray-900 focus:ring-gray-900"
                    />
                    <span className="text-sm text-gray-700">
                      {sector.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Flow Rates */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2 uppercase tracking-wider">
                Flow Rates (Liters per Hour) *
              </label>
              <div className="space-y-3">
                {formData.flowRates.map((rate, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <input
                      type="text"
                      value={rate}
                      onChange={(e) =>
                        handleFlowRateChange(index, e.target.value)
                      }
                      placeholder="e.g., 100 L/h"
                      className="flex-1 px-4 py-2 text-gray-900 border-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors"
                    />
                    {formData.flowRates.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeFlowRate(index)}
                        className="w-10 h-10 border-2 border-red-300 text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <svg
                          className="w-5 h-5 mx-auto"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addFlowRate}
                  className="px-4 py-2 border-2 border-gray-900 bg-white text-gray-900 hover:bg-gray-900 hover:text-white transition-colors text-sm font-medium"
                >
                  + Add Flow Rate
                </button>
              </div>
            </div>

            {/* Submit Button */}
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
                {uploading
                  ? "Saving..."
                  : editingPump
                  ? "Update Pump"
                  : "Add Pump"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

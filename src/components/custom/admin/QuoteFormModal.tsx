"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { generateQuotePDF } from "@/lib/pdfGenerator";

const emptyParamRow = { parameter: "", value: "" };

export default function QuoteFormModal({ request, quote, onClose, onSaved }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [generatingPDF, setGeneratingPDF] = useState(false);
  const [contact, setContact] = useState({
    fullName: request?.fullName || quote?.contact?.fullName || "",
    company: request?.company || quote?.contact?.company || "",
    email: request?.email || quote?.contact?.email || "",
    phone: request?.phone || quote?.contact?.phone || "",
    address: quote?.contact?.address || quote?.contact?.notes || "",
  });
  const [items, setItems] = useState([]);
  const [loadingItems, setLoadingItems] = useState(true);
  const [catalog, setCatalog] = useState({ pumps: [], accessories: [] });
  const [addType, setAddType] = useState("pump");
  const [addId, setAddId] = useState("");

  const requestPumpIds = useMemo(
    () =>
      request?.pumpIds ||
      quote?.items?.filter((i) => i.type === "pump").map((i) => i.id) ||
      [],
    [quote?.items, request?.pumpIds]
  );
  const requestAccessoryIds = useMemo(
    () =>
      request?.accessoryIds ||
      quote?.items?.filter((i) => i.type === "accessory").map((i) => i.id) ||
      [],
    [quote?.items, request?.accessoryIds]
  );

  useEffect(() => {
    const loadItems = async () => {
      setLoadingItems(true);
      try {
        const itemPromises = [
          ...requestPumpIds.map(async (pid) => {
            const snap = await getDoc(doc(db, "pumps", pid));
            const data = snap.exists() ? snap.data() : null;
            return {
              type: "pump",
              id: pid,
              name:
                data?.name ||
                data?.title ||
                request?.pumpNames?.find((n) => n === data?.name) ||
                "Pump",
              title: data?.title || "",
              image: data?.image || data?.images?.[0] || "",
              price:
                quote?.items?.find((i) => i.id === pid)?.price ??
                data?.price ??
                "",
              quantity: quote?.items?.find((i) => i.id === pid)?.quantity ?? 1,
              parameters: quote
                ? quote.items?.find((i) => i.id === pid)?.parameters || [
                    emptyParamRow,
                  ]
                : buildDefaultParameters(data),
            };
          }),
          ...requestAccessoryIds.map(async (aid) => {
            const snap = await getDoc(doc(db, "accessories", aid));
            const data = snap.exists() ? snap.data() : null;
            return {
              type: "accessory",
              id: aid,
              name: data?.name || data?.title || "Accessory",
              title: data?.title || "",
              image: data?.image || data?.images?.[0] || "",
              price:
                quote?.items?.find((i) => i.id === aid)?.price ??
                data?.price ??
                "",
              quantity: quote?.items?.find((i) => i.id === aid)?.quantity ?? 1,
              parameters: quote
                ? quote.items?.find((i) => i.id === aid)?.parameters || [
                    emptyParamRow,
                  ]
                : buildDefaultParameters(data),
            };
          }),
        ];
        const loaded = await Promise.all(itemPromises);
        setItems(loaded);
      } catch (err) {
        console.error("Failed to load quote items", err);
        setError("Failed to load items for quote.");
      } finally {
        setLoadingItems(false);
      }
    };

    loadItems();
  }, [quote, requestAccessoryIds, requestPumpIds, request?.pumpNames]);

  useEffect(() => {
    const loadCatalog = async () => {
      try {
        const [pumpSnap, accessorySnap] = await Promise.all([
          getDocs(collection(db, "pumps")),
          getDocs(collection(db, "accessories")),
        ]);
        setCatalog({
          pumps: pumpSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
          accessories: accessorySnap.docs.map((d) => ({
            id: d.id,
            ...d.data(),
          })),
        });
      } catch (err) {
        console.error("Failed to load catalog", err);
      }
    };
    loadCatalog();
  }, []);

  const buildDefaultParameters = (data) => {
    if (!data) return [emptyParamRow];
    const rows = [];
    if (Array.isArray(data.flowRates) && data.flowRates.length > 0) {
      rows.push({ parameter: "Flow Rate", value: data.flowRates.join(" / ") });
    }
    if (data.technologySlug) {
      rows.push({ parameter: "Technology", value: data.technologySlug });
    }
    return rows.length ? rows : [emptyParamRow];
  };

  const updateItemParam = (index, paramIndex, key, value) => {
    setItems((prev) =>
      prev.map((item, i) => {
        if (i !== index) return item;
        const params = [...(item.parameters || [])];
        params[paramIndex] = { ...params[paramIndex], [key]: value };
        return { ...item, parameters: params };
      })
    );
  };

  const addParamRow = (index) => {
    setItems((prev) =>
      prev.map((item, i) => {
        if (i !== index) return item;
        return {
          ...item,
          parameters: [...(item.parameters || []), emptyParamRow],
        };
      })
    );
  };

  const removeParamRow = (index, paramIndex) => {
    setItems((prev) =>
      prev.map((item, i) => {
        if (i !== index) return item;
        const params = [...(item.parameters || [])];
        params.splice(paramIndex, 1);
        return {
          ...item,
          parameters: params.length ? params : [emptyParamRow],
        };
      })
    );
  };

  const handleContactChange = (key, value) => {
    setContact((prev) => ({ ...prev, [key]: value }));
  };

  const updateItemPrice = (index, value) => {
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, price: value } : item))
    );
  };

  const updateItemQuantity = (index, value) => {
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, quantity: value } : item))
    );
  };

  const removeItem = (index) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAddItem = () => {
    if (!addId) return;
    const sourceList = addType === "pump" ? catalog.pumps : catalog.accessories;
    const selected = sourceList.find((i) => i.id === addId);
    if (!selected) return;

    const newItem = {
      type: addType,
      id: addId,
      name:
        selected.name ||
        selected.title ||
        (addType === "pump" ? "Pump" : "Accessory"),
      title: selected.title || "",
      image: selected.image || selected.images?.[0] || "",
      price: selected.price ?? "",
      quantity: 1,
      parameters: buildDefaultParameters(selected),
    };

    setItems((prev) => [...prev, newItem]);
    setAddId("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsSubmitting(true);
    try {
      const payload = {
        contact,
        requestId:
          request?.requestId || request?.id || quote?.requestId || null,
        zohoId: request?.zohoId || quote?.zohoId || null,
        items: items.map((item) => ({
          ...item,
          price: item.price ?? "",
          quantity: item.quantity ?? 1,
          totalPrice:
            (Number(item.price || 0) || 0) * (Number(item.quantity || 1) || 1),
          parameters: (item.parameters || []).map((row) => ({
            parameter: row.parameter?.trim() || "",
            value: row.value?.trim() || "",
          })),
        })),
        status: quote?.status || "draft",
        createdAt: quote?.createdAt || serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      if (quote?.id) {
        await updateDoc(doc(db, "quotes", quote.id), payload);
      } else {
        await addDoc(collection(db, "quotes"), payload);
      }

      setSuccess("Quote saved");
      onSaved?.();
      setTimeout(() => onClose?.(), 300);
    } catch (err) {
      console.error("Failed to save quote", err);
      setError("Failed to save quote.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadPDF = async () => {
    setGeneratingPDF(true);
    try {
      // Create a temporary quote object with current form data
      const tempQuote = {
        id: quote?.id || "DRAFT",
        contact,
        items: items.map((item) => ({
          ...item,
          price: item.price ?? "",
          quantity: item.quantity ?? 1,
          totalPrice:
            (Number(item.price || 0) || 0) * (Number(item.quantity || 1) || 1),
          parameters: (item.parameters || []).map((row) => ({
            parameter: row.parameter?.trim() || "",
            value: row.value?.trim() || "",
          })),
        })),
        status: quote?.status || "draft",
        createdAt: quote?.createdAt || new Date(),
        updatedAt: new Date(),
      };

      await generateQuotePDF(tempQuote);
    } catch (err) {
      console.error("Failed to generate PDF:", err);
      setError("Failed to generate PDF. Please try again.");
    } finally {
      setGeneratingPDF(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-8">
      <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-auto border-2 border-gray-900 shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-900">
              Quote
            </p>
            <h2 className="text-2xl font-semibold text-gray-900">
              {quote?.id ? "Edit Quote" : "Create Quote"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-800 hover:text-gray-900 text-sm font-medium"
            type="button"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-4 space-y-6">
          {error && (
            <div className="p-3 border-2 border-red-200 bg-red-50 text-red-800 text-sm">
              {error}
            </div>
          )}
          {success && (
            <div className="p-3 border-2 border-green-200 bg-green-50 text-green-800 text-sm">
              {success}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-gray-900 mb-2">
                Full Name
              </label>
              <input
                className="w-full border-2 border-gray-300 px-3 py-2 focus:border-gray-900 outline-none text-gray-900"
                value={contact.fullName}
                onChange={(e) =>
                  handleContactChange("fullName", e.target.value)
                }
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-gray-900 mb-2">
                Company
              </label>
              <input
                className="w-full border-2 border-gray-300 px-3 py-2 focus:border-gray-900 outline-none text-gray-900"
                value={contact.company}
                onChange={(e) => handleContactChange("company", e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-gray-900 mb-2">
                Email
              </label>
              <input
                type="email"
                className="w-full border-2 border-gray-300 px-3 py-2 focus:border-gray-900 outline-none text-gray-900"
                value={contact.email}
                onChange={(e) => handleContactChange("email", e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-gray-900 mb-2">
                Phone
              </label>
              <input
                className="w-full border-2 border-gray-300 px-3 py-2 focus:border-gray-900 outline-none text-gray-900"
                value={contact.phone}
                onChange={(e) => handleContactChange("phone", e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-gray-900 mb-2">
              Address
            </label>
            <textarea
              className="w-full border-2 border-gray-300 px-3 py-2 focus:border-gray-900 outline-none min-h-[80px] text-gray-900"
              value={contact.address}
              onChange={(e) => handleContactChange("address", e.target.value)}
              placeholder="Customer address for this quote."
            />
          </div>

          <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Items</h3>
              <div className="flex items-center gap-2">
                <select
                  value={addType}
                  onChange={(e) => {
                    setAddType(e.target.value);
                    setAddId("");
                  }}
                  className="border-2 border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-gray-900 outline-none bg-white"
                >
                  <option value="pump">Pumps</option>
                  <option value="accessory">Accessories</option>
                </select>
                <select
                  value={addId}
                  onChange={(e) => setAddId(e.target.value)}
                  className="border-2 border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-gray-900 outline-none bg-white"
                >
                  <option value="">Select {addType}</option>
                  {(addType === "pump"
                    ? catalog.pumps
                    : catalog.accessories
                  ).map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name || item.title || item.id}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleAddItem}
                  className="px-3 py-2 border-2 border-gray-900 bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800"
                >
                  + Add
                </button>
              </div>
              {loadingItems && (
                <span className="text-sm text-gray-700">Loading items...</span>
              )}
            </div>

            <div className="space-y-4">
              {items.map((item, idx) => (
                <div
                  key={`${item.type}-${item.id}-${idx}`}
                  className="border border-gray-200"
                >
                  <div className="px-4 py-3 bg-gray-50 flex items-center gap-4">
                    <div className="relative w-20 h-16 bg-white border border-gray-200 overflow-hidden flex-shrink-0">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name || "Item"}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs text-gray-600">
                          No image
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-xs uppercase tracking-[0.2em] text-gray-700">
                        {item.type}
                      </p>
                      <p className="text-base font-semibold text-gray-900">
                        {item.name || "Item"}
                      </p>
                      {item.title && (
                        <p className="text-sm text-gray-800">{item.title}</p>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          <label className="text-sm font-semibold text-gray-900">
                            Price
                          </label>
                          <input
                            type="number"
                            min="0"
                            step="any"
                            required
                            className="w-24 border-2 border-gray-300 px-2 py-1 text-sm text-gray-900 focus:border-gray-900 outline-none"
                            value={item.price}
                            onChange={(e) =>
                              updateItemPrice(idx, e.target.value)
                            }
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(idx)}
                          className="text-sm text-red-700 hover:text-red-900"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-semibold text-gray-900">
                          Quantity
                        </label>
                        <input
                          type="number"
                          min="1"
                          step="1"
                          required
                          className="w-20 border-2 border-gray-300 px-2 py-1 text-sm text-gray-900 focus:border-gray-900 outline-none"
                          value={item.quantity}
                          onChange={(e) =>
                            updateItemQuantity(idx, e.target.value)
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <div className="overflow-x-auto border border-gray-200">
                      <table className="min-w-full">
                        <thead className="bg-gray-100">
                          <tr className="text-left text-xs uppercase tracking-[0.2em] text-gray-600">
                            <th className="px-3 py-2 w-1/2">Parameter</th>
                            <th className="px-3 py-2 w-1/2">Value</th>
                            <th className="px-3 py-2 text-right w-16">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {(item.parameters || []).map((row, pIdx) => (
                            <tr key={pIdx} className="border-t border-gray-100">
                              <td className="px-3 py-2">
                                <input
                                  className="w-full border-2 border-gray-300 px-2 py-1 focus:border-gray-900 outline-none text-sm text-gray-900"
                                  value={row.parameter}
                                  onChange={(e) =>
                                    updateItemParam(
                                      idx,
                                      pIdx,
                                      "parameter",
                                      e.target.value
                                    )
                                  }
                                  placeholder="Parameter"
                                />
                              </td>
                              <td className="px-3 py-2">
                                <input
                                  className="w-full border-2 border-gray-300 px-2 py-1 focus:border-gray-900 outline-none text-sm text-gray-900"
                                  value={row.value}
                                  onChange={(e) =>
                                    updateItemParam(
                                      idx,
                                      pIdx,
                                      "value",
                                      e.target.value
                                    )
                                  }
                                  placeholder="Value"
                                />
                              </td>
                              <td className="px-3 py-2 text-right">
                                <button
                                  type="button"
                                  onClick={() => removeParamRow(idx, pIdx)}
                                  className="text-xs text-red-600 hover:text-red-800"
                                >
                                  Remove
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <button
                      type="button"
                      onClick={() => addParamRow(idx)}
                      className="text-sm text-gray-700 hover:text-gray-900 font-medium"
                    >
                      + Add parameter
                    </button>
                  </div>
                </div>
              ))}

              {!items.length && !loadingItems && (
                <p className="text-sm text-gray-600">
                  No items found for this request.
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 text-sm text-gray-700 hover:text-gray-900"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDownloadPDF}
              disabled={generatingPDF || !items.length}
              className="px-4 py-2 border border-blue-300 text-sm text-blue-700 hover:text-blue-900 disabled:opacity-60"
            >
              {generatingPDF ? "Generating..." : "Download PDF"}
            </button>
            <button
              type="submit"
              className="px-5 py-2 border-2 border-gray-900 bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 disabled:opacity-60"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Saving..."
                : quote?.id
                ? "Save Quote"
                : "Create Quote"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

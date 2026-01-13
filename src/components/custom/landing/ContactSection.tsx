"use client";

import { useEffect, useState, useRef } from "react";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function ContactSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [request, setRequest] = useState("");
  const [pumps, setPumps] = useState([]);
  const [accessories, setAccessories] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]); // store "pump:<id>" or "accessory:<id>"
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const loadData = async () => {
      try {
        const pumpsSnap = await getDocs(collection(db, "pumps"));
        const pumpsData = pumpsSnap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setPumps(pumpsData);

        const accSnap = await getDocs(collection(db, "accessories"));
        const accData = accSnap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setAccessories(accData);
      } catch (err) {
        console.error("Failed to load form options:", err);
      }
    };

    loadData();
  }, []);

  const handleSelectionChange = (e) => {
    const options = Array.from(e.target.selectedOptions || []);
    const values = options.map((opt: any) => opt.value);
    setSelectedItems(values);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!fullName || !email || !request) {
      setError("Please fill in Full Name, Email and Request.");
      return;
    }

    setSubmitting(true);
    try {
      const selectedPumpIds = selectedItems
        .filter((v) => v.startsWith("pump:"))
        .map((v) => v.replace("pump:", ""));
      const selectedAccessoryIds = selectedItems
        .filter((v) => v.startsWith("accessory:"))
        .map((v) => v.replace("accessory:", ""));

      const selectedPumpDetails = pumps.filter((p) =>
        selectedPumpIds.includes(p.id)
      );
      const selectedAccessoryDetails = accessories.filter((a) =>
        selectedAccessoryIds.includes(a.id)
      );

      // Add to Firebase (existing)
      await addDoc(collection(db, "requests"), {
        fullName: fullName.trim(),
        company: company.trim(),
        phone: phone.trim(),
        email: email.trim(),
        request: request.trim(),
        pumpIds: selectedPumpDetails.map((p) => p.id),
        pumpNames: selectedPumpDetails.map(
          (p) => p.name || p.title || "(Unnamed pump)"
        ),
        accessoryIds: selectedAccessoryDetails.map((a) => a.id),
        accessoryNames: selectedAccessoryDetails.map(
          (a) => a.name || a.title || "(Accessory)"
        ),
        createdAt: new Date(),
      });

      // Send to Zoho CRM
      const [fName, ...lNameParts] = fullName.trim().split(" ");
      const lName = lNameParts.join(" ") || fName;
      const fNameReal = lNameParts.length > 0 ? fName : "N/A"; // Use N/A if first name is missing

      const requestId = `REQ-${Date.now()}-${Math.random()
        .toString(36)
        .substr(2, 5)
        .toUpperCase()}`;

      // Prepare items for Zoho subform
      const items = [
        ...selectedPumpDetails.map((p) => ({
          type: "pump",
          id: p.id,
          name: p.name || p.title,
          title: p.title,
          imageUrl:
            Array.isArray(p.images) && p.images.length > 0
              ? p.images[0]
              : p.image,
          unitPrice: p.price,
          quantity: 1,
          technology: p.technology,
          flowRate:
            Array.isArray(p.flowRates) && p.flowRates.length > 0
              ? p.flowRates[0]
              : undefined,
        })),
        ...selectedAccessoryDetails.map((a) => ({
          type: "accessory",
          id: a.id,
          name: a.name || a.title,
          title: a.title,
          imageUrl:
            Array.isArray(a.images) && a.images.length > 0
              ? a.images[0]
              : a.image,
          unitPrice: a.price,
          quantity: 1,
        })),
      ];

      try {
        const zohoResponse = await fetch("/api/create-lead", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            First_Name: fNameReal,
            Last_Name: lName,
            Email: email.trim(),
            Phone: phone.trim(),
            Company: company.trim() || "Individual",
            Description: `Request: ${request.trim()}\n\nSelected Pumps: ${selectedPumpDetails
              .map((p) => p.name || p.title)
              .join(", ")}\nSelected Accessories: ${selectedAccessoryDetails
              .map((a) => a.name || a.title)
              .join(", ")}`,
            Lead_Source: "Website Landing Page",
            Request_ID: requestId,
            Contact_Full_Name: fullName.trim(),
            items: items,
            Items_JSON: JSON.stringify(items),
          }),
        });

        if (!zohoResponse.ok) {
          const zohoError = await zohoResponse.json();
          console.error("Zoho API error:", zohoError);
        }
      } catch (zohoErr) {
        console.error("Failed to sync with Zoho:", zohoErr);
        // We don't block the UI success if Zoho fails, as it's already in Firebase
      }

      setSuccess("Your request has been submitted. We will contact you soon.");
      setFullName("");
      setCompany("");
      setPhone("");
      setEmail("");
      setRequest("");
      setSelectedItems([]);
    } catch (err) {
      console.error("Failed to submit request:", err);
      setError("Failed to submit your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact-section"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border-2 border-gray-900 bg-white overflow-hidden">
          {/* Left Side - Content */}
          <div className="p-12 md:p-16 lg:p-20 flex flex-col justify-center">
            <div
              className={`transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium text-gray-900 mb-6 leading-tight tracking-tight">
                You did not find
                <br />
                <span className="text-gray-600">
                  what you were looking for?
                </span>
              </h2>

              <div className="w-16 h-px bg-gray-900 mb-8" />

              <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-10 max-w-xl">
                In addition to the pumps available in the catalog, we create
                customized solutions designed to meet your needs. Tell us more
                about your application and we will suggest the most suitable
                pumps.
              </p>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="bg-gray-50 border-l-2 border-gray-900 min-h-[400px] lg:min-h-[600px]">
            <div
              className={`h-full w-full p-8 md:p-10 lg:p-12 transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
                Get Your Quote
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Fill in the form and select the pumps you are interested in. Our
                team will contact you as soon as possible.
              </p>

              {error && (
                <div className="mb-4 p-3 border-2 border-red-200 bg-red-50 text-sm text-red-800">
                  {error}
                </div>
              )}
              {success && (
                <div className="mb-4 p-3 border-2 border-green-200 bg-green-50 text-sm text-green-800">
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-900 mb-1 uppercase tracking-wider">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3 py-2 text-sm text-gray-900 border-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-900 mb-1 uppercase tracking-wider">
                      Company
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full px-3 py-2 text-sm text-gray-900 border-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-900 mb-1 uppercase tracking-wider">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 text-sm text-gray-900 border-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-900 mb-1 uppercase tracking-wider">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 text-sm text-gray-900 border-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Pump / Accessory Selection */}
                <div>
                  <label className="block text-xs font-medium text-gray-900 mb-2 uppercase tracking-wider">
                    Select pumps or accessories (optional, multiple)
                  </label>
                  <div className="border-2 border-gray-200 bg-white p-3 max-h-52 overflow-y-auto">
                    <p className="text-[11px] font-semibold uppercase text-gray-500 mb-2">
                      Pumps
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-3">
                      {pumps.map((pump) => (
                        <label
                          key={pump.id}
                          className="flex items-center gap-2 text-xs text-gray-800 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={selectedItems.includes(`pump:${pump.id}`)}
                            onChange={(e) => {
                              const value = `pump:${pump.id}`;
                              if (e.target.checked) {
                                setSelectedItems((prev) => [...prev, value]);
                              } else {
                                setSelectedItems((prev) =>
                                  prev.filter((v) => v !== value)
                                );
                              }
                            }}
                            className="w-4 h-4 border-2 border-gray-900 text-gray-900 focus:ring-gray-900"
                          />
                          <span>
                            {pump.name || pump.title || "Unnamed pump"}
                          </span>
                        </label>
                      ))}
                    </div>

                    <p className="text-[11px] font-semibold uppercase text-gray-500 mb-2">
                      Accessories
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {accessories.map((acc) => (
                        <label
                          key={acc.id}
                          className="flex items-center gap-2 text-xs text-gray-800 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={selectedItems.includes(
                              `accessory:${acc.id}`
                            )}
                            onChange={(e) => {
                              const value = `accessory:${acc.id}`;
                              if (e.target.checked) {
                                setSelectedItems((prev) => [...prev, value]);
                              } else {
                                setSelectedItems((prev) =>
                                  prev.filter((v) => v !== value)
                                );
                              }
                            }}
                            className="w-4 h-4 border-2 border-gray-900 text-gray-900 focus:ring-gray-900"
                          />
                          <span>{acc.name || acc.title || "Accessory"}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-gray-500">
                    Select any items that apply. You can also leave this empty
                    and just describe your request.
                  </p>
                </div>

                {/* Request text */}
                <div>
                  <label className="block text-xs font-medium text-gray-900 mb-1 uppercase tracking-wider">
                    Request / Application details *
                  </label>
                  <textarea
                    value={request}
                    onChange={(e) => setRequest(e.target.value)}
                    rows={4}
                    className="w-full px-3 py-2 text-sm text-gray-900 border-2 border-gray-200 focus:border-gray-900 focus:outline-none transition-colors resize-none"
                    placeholder="Describe your application, operating conditions and any specific requirements..."
                  />
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-3 border-2 border-gray-900 bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? "Sending..." : "Submit Request"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

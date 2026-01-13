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
      className="relative py-24 md:py-32 bg-gray-50 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#1a1a1a 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Side: Technical Support & Direct Contact */}
          <div
            className={`transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="w-8 h-px bg-steel-blue" />
              <span className="text-xs font-bold text-steel-blue uppercase tracking-[0.3em]">
                Direct Consult
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-gray-900 mb-8 leading-tight tracking-tight">
              Talk to an
              <br />
              <span className="text-gray-400">Engineer.</span>
            </h2>

            <p className="text-lg text-industrial-grey leading-relaxed mb-12 max-w-lg">
              Our technical team is ready to assist with pump selection, system
              integration, and custom configuration for your industrial
              application.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white border border-gray-100 flex items-center justify-center text-steel-blue flex-shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-1">
                    Direct Line
                  </h4>
                  <p className="text-lg font-heading font-bold text-gray-900">
                    +91 98259 59000
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white border border-gray-100 flex items-center justify-center text-steel-blue flex-shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-1">
                    Email Inquiry
                  </h4>
                  <p className="text-lg font-heading font-bold text-gray-900">
                    sales@simcomachine.com
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-16 p-8 bg-white border border-gray-100 rounded-2xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest">
                  Engineering Status: Online
                </span>
              </div>
              <p className="text-xs text-industrial-grey">
                Standard response time for technical RFQs is within 4 business
                hours.
              </p>
            </div>
          </div>

          {/* Right Side: RFQ Form */}
          <div
            className={`transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <div className="bg-white p-8 md:p-12 shadow-2xl shadow-gray-200 border border-gray-50 rounded-3xl">
              <h3 className="text-2xl font-heading font-bold text-gray-900 mb-2">
                Request For Quote
              </h3>
              <p className="text-sm text-industrial-grey mb-8">
                Precision details for engineering consultation.
              </p>

              {error && (
                <div className="mb-6 p-4 bg-red-50 text-red-700 text-xs font-bold border-l-4 border-red-500">
                  {error}
                </div>
              )}
              {success && (
                <div className="mb-6 p-4 bg-green-50 text-green-700 text-xs font-bold border-l-4 border-green-500">
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 border-none focus:ring-2 focus:ring-steel-blue/20 transition-all text-sm"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Company
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 border-none focus:ring-2 focus:ring-steel-blue/20 transition-all text-sm"
                      placeholder="Tech Indus Ltd."
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 border-none focus:ring-2 focus:ring-steel-blue/20 transition-all text-sm"
                      placeholder="john@company.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 border-none focus:ring-2 focus:ring-steel-blue/20 transition-all text-sm"
                      placeholder="+91 00000 00000"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Selected Interest
                  </label>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {pumps
                      .concat(accessories)
                      .slice(0, 6)
                      .map((item) => {
                        const idPrefix = pumps.includes(item)
                          ? "pump"
                          : "accessory";
                        const value = `${idPrefix}:${item.id}`;
                        const isSelected = selectedItems.includes(value);

                        return (
                          <button
                            key={value}
                            type="button"
                            onClick={() => {
                              if (isSelected) {
                                setSelectedItems((prev) =>
                                  prev.filter((v) => v !== value)
                                );
                              } else {
                                setSelectedItems((prev) => [...prev, value]);
                              }
                            }}
                            className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider transition-all border ${
                              isSelected
                                ? "bg-steel-blue border-steel-blue text-white shadow-lg shadow-steel-blue/20"
                                : "bg-white border-gray-100 text-gray-400 hover:border-gray-200"
                            }`}
                          >
                            {item.name || item.title}
                          </button>
                        );
                      })}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Application Details *
                  </label>
                  <textarea
                    value={request}
                    onChange={(e) => setRequest(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-50 border-none focus:ring-2 focus:ring-steel-blue/20 transition-all text-sm resize-none"
                    placeholder="Describe your technical requirements..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 bg-gray-900 text-white text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-steel-blue transition-all shadow-xl shadow-gray-200 disabled:opacity-50"
                >
                  {submitting
                    ? "Processing Request..."
                    : "Finalize Selection & Request Quote"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

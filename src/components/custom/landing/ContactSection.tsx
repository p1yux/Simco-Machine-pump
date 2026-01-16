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
  const [selectedItems, setSelectedItems] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIsVisible(true);
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  useEffect(() => {
    const loadData = async () => {
      try {
        const pumpsSnap = await getDocs(collection(db, "pumps"));
        setPumps(pumpsSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
        const accSnap = await getDocs(collection(db, "accessories"));
        setAccessories(
          accSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
        );
      } catch (err) {
        console.error("Failed to load form options:", err);
      }
    };
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fullName || !email || !request) {
      setError("Please provide all required technical details.");
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const selectedItemsDetails = [
        ...pumps.filter((p) => selectedItems.includes(`pump:${p.id}`)),
        ...accessories.filter((a) =>
          selectedItems.includes(`accessory:${a.id}`)
        ),
      ];

      const response = await fetch("/api/create-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          company,
          request,
          items: selectedItemsDetails,
        }),
      });

      const { zohoId, error: apiError } = await response.json();
      if (!response.ok) throw new Error(apiError || "Submission failed");

      await addDoc(collection(db, "requests"), {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        company: company.trim(),
        request: request.trim(),
        zohoId: zohoId || null,
        items: selectedItemsDetails.map((i) => ({
          id: i.id,
          name: i.name || i.title,
        })),
        createdAt: new Date(),
      });

      setSuccess(
        "Submission received. An application engineer will contact you."
      );
      setFullName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setRequest("");
      setSelectedItems([]);
    } catch (err: any) {
      setError(err.message || "An error occurred during transmission.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact-section"
      ref={sectionRef}
      className="relative py-32 bg-white overflow-hidden border-t border-gray-50"
    >
      {/* Background Technical Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gray-50/30 -z-0 pointer-events-none border-l border-gray-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-24 items-start">
          <div
            className={`transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="inline-flex items-center gap-4 mb-10 group">
              <div className="w-12 h-px bg-gray-900 group-hover:w-20 transition-all duration-500" />
              <span className="text-[11px] font-bold text-gray-900 uppercase tracking-[0.4em]">
                Direct Consultant
              </span>
            </div>

            <h2 className="text-5xl md:text-7xl font-heading font-bold text-gray-900 mb-10 leading-[0.9] tracking-tighter">
              Application <br />
              <span className="font-serif italic font-normal text-gray-400">
                Engineering.
              </span>
            </h2>

            <p className="text-lg text-gray-500 font-light leading-relaxed mb-16 max-w-md">
              Collaborate directly with our technical experts to specify the
              ideal configuration for your industrial requirements.
            </p>

            <div className="space-y-12">
              {[
                {
                  label: "Technical Support",
                  value: "+91 99980 14999",
                  detail: "Mon-Sat / 09:00 - 18:00 IST",
                },
                {
                  label: "Global Sales",
                  value: "sales@simcomachine.com",
                  detail: "24h Response Standard",
                },
              ].map((item, i) => (
                <div key={i} className="group">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">
                    {item.label}
                  </span>
                  <p className="text-xl font-heading font-bold text-gray-900 mb-1">
                    {item.value}
                  </p>
                  <p className="text-xs text-gray-400 font-light">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-20 pt-10 border-t border-gray-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-2 h-2 rounded-full bg-gray-900" />
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">
                  System_Status: READY
                </span>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed font-mono uppercase">
                Technical specifications provided in the form will be analyzed
                by our engineering department prior to first contact.
              </p>
            </div>
          </div>

          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12"
            }`}
          >
            <div className="bg-white p-10 md:p-16 border border-gray-100 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.05)]">
              <div className="flex justify-between items-start mb-12">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 tracking-tight mb-2">
                    Technical Request Form
                  </h3>
                </div>
              </div>

              {error && (
                <div className="mb-8 p-4 bg-gray-50 text-gray-900 text-xs font-mono uppercase tracking-widest border-l-2 border-gray-900">
                  {error}
                </div>
              )}
              {success && (
                <div className="mb-8 p-4 bg-gray-900 text-white text-xs font-mono uppercase tracking-widest">
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="relative group">
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full py-2 bg-transparent border-b border-gray-200 focus:border-gray-900 transition-all outline-none text-gray-900 placeholder:text-gray-300"
                      placeholder="Full Name / Principal Engineer"
                    />
                    <label className="absolute -top-4 left-0 text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                      Personal_Identity
                    </label>
                  </div>
                  <div className="relative group">
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full py-2 bg-transparent border-b border-gray-200 focus:border-gray-900 transition-all outline-none text-gray-900 placeholder:text-gray-300"
                      placeholder="Organization Name"
                    />
                    <label className="absolute -top-4 left-0 text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                      Corporate_Entity
                    </label>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                  <div className="relative group">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full py-2 bg-transparent border-b border-gray-200 focus:border-gray-900 transition-all outline-none text-gray-900 placeholder:text-gray-300"
                      placeholder="technical@organization.com"
                    />
                    <label className="absolute -top-4 left-0 text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                      Digital_Correspondence
                    </label>
                  </div>
                  <div className="relative group">
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full py-2 bg-transparent border-b border-gray-200 focus:border-gray-900 transition-all outline-none text-gray-900 placeholder:text-gray-300"
                      placeholder="+Country Code / 000..."
                    />
                    <label className="absolute -top-4 left-0 text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                      Communication_Link
                    </label>
                  </div>
                </div>

                <div className="space-y-6">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
                    Application Selection (Specify Series)
                  </label>
                  <div className="flex flex-wrap gap-3">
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
                            onClick={() =>
                              isSelected
                                ? setSelectedItems((prev) =>
                                    prev.filter((v) => v !== value)
                                  )
                                : setSelectedItems((prev) => [...prev, value])
                            }
                            className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest border transition-all duration-500 ${
                              isSelected
                                ? "bg-gray-900 border-gray-900 text-white"
                                : "border-gray-100 text-gray-400 hover:border-gray-300"
                            }`}
                          >
                            {item.name || item.title}
                          </button>
                        );
                      })}
                  </div>
                </div>

                <div className="relative">
                  <textarea
                    value={request}
                    onChange={(e) => setRequest(e.target.value)}
                    rows={4}
                    className="w-full py-4 bg-transparent border-b border-gray-200 focus:border-gray-900 transition-all outline-none text-gray-900 placeholder:text-gray-300 resize-none font-light leading-relaxed"
                    placeholder="Provide technical constraints, fluid viscosity, preferred flow rates..."
                  />
                  <label className="absolute -top-4 left-0 text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                    Application_Analysis
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full relative py-6 bg-gray-900 text-white text-[11px] font-bold uppercase tracking-[0.4em] overflow-hidden group disabled:opacity-50"
                >
                  <span className="relative z-10">
                    {submitting
                      ? "Transmission in Progress..."
                      : "Request Technical Review"}
                  </span>
                  <div className="absolute inset-0 bg-gray-800 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

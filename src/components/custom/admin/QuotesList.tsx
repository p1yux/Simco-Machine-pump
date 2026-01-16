"use client";

import { useEffect, useState } from "react";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { generateQuotePDF } from "@/lib/pdfGenerator";
import QuoteFormModal from "./QuoteFormModal";

export default function QuotesList() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedQuote, setSelectedQuote] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [sending, setSending] = useState(null);
  const [approving, setApproving] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [generatingPDF, setGeneratingPDF] = useState(null);

  useEffect(() => {
    loadQuotes();
  }, []);

  const loadQuotes = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "quotes"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...(docSnap.data() as any),
      }));
      setQuotes(data);
    } catch (err) {
      console.error("Failed to load quotes", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (quoteId) => {
    if (!confirm("Delete this quote?")) return;
    setDeleting(quoteId);
    try {
      await deleteDoc(doc(db, "quotes", quoteId));
      setQuotes((prev) => prev.filter((q) => q.id !== quoteId));
    } catch (err) {
      alert("Failed to delete quote");
    } finally {
      setDeleting(null);
    }
  };

  const handleSend = async (quoteId) => {
    const quote = quotes.find((q) => q.id === quoteId);
    if (!quote) {
      alert("Quote not found");
      return;
    }

    if (!quote.contact?.email) {
      alert("No email address found for this quote");
      return;
    }

    if (!confirm(`Send quotation to ${quote.contact.email}?`)) {
      return;
    }

    setSending(quoteId);
    try {
      // Send email with PDF attachment
      const response = await fetch("/api/send-quote-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(quote),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to send email");
      }

      // Update quote status in Firestore
      await updateDoc(doc(db, "quotes", quoteId), {
        status: "sent",
        sentAt: serverTimestamp(),
      });

      setQuotes((prev) =>
        prev.map((q) =>
          q.id === quoteId ? { ...q, status: "sent", sentAt: new Date() } : q
        )
      );

      alert("Email sent successfully!");
    } catch (err) {
      console.error("Error sending email:", err);
      alert(`Failed to send email: ${err.message}`);
    } finally {
      setSending(null);
    }
  };

  const handleApprove = async (quoteId) => {
    const quote = quotes.find((q) => q.id === quoteId);
    if (!quote) return;

    if (
      !confirm(
        `Are you sure you want to APPROVE this quote and send the PERFORMA INVOICE to ${quote.contact.email}?`
      )
    ) {
      return;
    }

    setApproving(quoteId);
    try {
      // Send Performa Invoice Email
      const response = await fetch("/api/send-performa-invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(quote),
      });

      const result = await response.json();
      if (!response.ok)
        throw new Error(result.error || "Failed to send performa invoice");

      // Update status in Firestore
      await updateDoc(doc(db, "quotes", quoteId), {
        status: "approved",
        approvedAt: serverTimestamp(),
      });

      // Update Zoho CRM status
      try {
        await fetch("/api/update-zoho-lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            zohoId: quote.zohoId,
            requestId: quote.requestId,
            status: "Approved - Proforma Sent",
          }),
        });
      } catch (zohoErr) {
        console.error("Failed to update Zoho status:", zohoErr);
      }

      setQuotes((prev) =>
        prev.map((q) =>
          q.id === quoteId
            ? { ...q, status: "approved", approvedAt: new Date() }
            : q
        )
      );

      alert("Quote approved and Proforma Invoice sent!");
    } catch (err) {
      console.error("Error approving quote:", err);
      alert(`Failed: ${err.message}`);
    } finally {
      setApproving(null);
    }
  };

  const handleDownloadPDF = async (quote) => {
    setGeneratingPDF(quote.id);
    try {
      await generateQuotePDF(quote);
    } catch (err) {
      console.error("Failed to generate PDF:", err);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setGeneratingPDF(null);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Loading quotes...</p>
      </div>
    );
  }

  if (!quotes.length) {
    return (
      <div className="text-center py-12 border-2 border-gray-200">
        <p className="text-gray-700">
          No quotes yet. Create one from a request.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {quotes.map((quote) => {
        const created =
          quote.createdAt?.toDate?.() instanceof Date
            ? quote.createdAt.toDate()
            : null;
        const sent =
          quote.sentAt?.toDate?.() instanceof Date
            ? quote.sentAt.toDate()
            : null;

        return (
          <div
            key={quote.id}
            className="bg-white border-2 border-gray-200 hover:border-gray-900 transition-colors p-5"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
                  Quote
                </p>
                <h3 className="text-xl font-semibold text-gray-900">
                  {quote.contact?.fullName || "Contact"}
                </h3>
                <p className="text-sm text-gray-700">{quote.contact?.email}</p>
                {quote.contact?.company && (
                  <p className="text-sm text-gray-700">
                    {quote.contact.company}
                  </p>
                )}
                <div className="flex flex-wrap gap-2 pt-2">
                  {quote.items?.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 text-xs bg-gray-100 border border-gray-300 text-gray-800"
                    >
                      {item.name || item.type}
                    </span>
                  ))}
                </div>
                {quote.contact?.notes && (
                  <p className="text-sm text-gray-600 pt-1">
                    {quote.contact.notes}
                  </p>
                )}
              </div>
              <div className="text-sm text-gray-600 space-y-1 md:text-right">
                {created && (
                  <p>
                    Created: {created.toLocaleDateString()}{" "}
                    {created.toLocaleTimeString()}
                  </p>
                )}
                {sent && (
                  <p>
                    Sent: {sent.toLocaleDateString()}{" "}
                    {sent.toLocaleTimeString()}
                  </p>
                )}
                <p
                  className={`font-semibold ${
                    quote.status === "sent" ? "text-green-700" : "text-gray-800"
                  }`}
                >
                  Status: {quote.status || "draft"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-4">
              <button
                onClick={() => {
                  setSelectedQuote(quote);
                  setShowForm(true);
                }}
                className="px-3 py-2 border border-gray-300 text-sm text-gray-800 hover:text-gray-900"
              >
                Preview / Edit
              </button>
              <button
                onClick={() => handleDownloadPDF(quote)}
                disabled={generatingPDF === quote.id}
                className="px-3 py-2 border border-blue-300 text-sm text-blue-700 hover:text-blue-900 disabled:opacity-60"
              >
                {generatingPDF === quote.id ? "Generating..." : "Download PDF"}
              </button>
              <button
                onClick={() => handleSend(quote.id)}
                disabled={sending === quote.id}
                className="px-3 py-2 border border-blue-900 text-blue-900 text-sm font-semibold hover:bg-blue-50 disabled:opacity-60"
              >
                {sending === quote.id ? "Sending Quote..." : "Send Quotation"}
              </button>
              <button
                onClick={() => handleApprove(quote.id)}
                disabled={approving === quote.id || quote.status === "approved"}
                className="px-3 py-2 border-2 border-green-700 bg-green-700 text-white text-sm font-semibold hover:bg-green-800 disabled:opacity-60"
              >
                {approving === quote.id
                  ? "Approving..."
                  : quote.status === "approved"
                  ? "Approved & Sent"
                  : "Approve & Send Performa"}
              </button>
              <button
                onClick={() => handleDelete(quote.id)}
                disabled={deleting === quote.id}
                className="px-3 py-2 border border-red-300 text-sm text-red-700 hover:text-red-900"
              >
                {deleting === quote.id ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        );
      })}

      {showForm && (
        <QuoteFormModal
          quote={selectedQuote}
          request={null}
          onClose={() => setShowForm(false)}
          onSaved={() => {
            setShowForm(false);
            loadQuotes();
          }}
        />
      )}
    </div>
  );
}

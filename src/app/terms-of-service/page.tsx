import React from "react";

export const metadata = {
  title: "Terms of Service | Simco Machine",
  description:
    "Terms of Service for Simco Machine - Outlining the rules and regulations for the use of our website.",
};

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-white py-20 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 border-b-2 border-gray-900 pb-4">
          Terms of Service
        </h1>

        <div className="space-y-8 text-gray-700 leading-relaxed text-lg">
          <section>
            <p className="font-medium text-gray-900">
              Last Updated: January 13, 2026
            </p>
            <p className="mt-4">
              Welcome to Simco Machine! These terms and conditions outline the
              rules and regulations for the use of Simco Machine&apos;s Website,
              located at simcomachine.com.
            </p>
            <p className="mt-2 text-sm italic">
              By accessing this website we assume you accept these terms and
              conditions. Do not continue to use Simco Machine if you do not
              agree to take all of the terms and conditions stated on this page.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              1. Intellectual Property Rights
            </h2>
            <p>
              Unless otherwise stated, Simco Machine and/or its licensors own
              the intellectual property rights for all material on Simco
              Machine. All intellectual property rights are reserved. You may
              access this from Simco Machine for your own personal use subjected
              to restrictions set in these terms and conditions.
            </p>
            <p className="mt-2">You must not:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Republish material from Simco Machine</li>
              <li>Sell, rent or sub-license material from Simco Machine</li>
              <li>Reproduce, duplicate or copy material from Simco Machine</li>
              <li>Redistribute content from Simco Machine</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              2. Quotations and Product Information
            </h2>
            <p>
              All technical specifications, flow rates, and performance charts
              provided on this website are for informational purposes. While we
              strive for accuracy, actual performance may vary based on specific
              operating conditions and technical applications.
            </p>
            <p className="mt-2">
              Quotations provided through our contact forms are estimates and do
              not constitute a binding contract until a formal purchase order is
              accepted by Simco Machine.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              3. User Responsibilities
            </h2>
            <p>
              When using our website to request quotes or information, you agree
              to provide accurate and complete information. You are responsible
              for ensuring that the pumps and machinery selected are appropriate
              for your intended industrial applications.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              4. Limitation of Liability
            </h2>
            <p>
              In no event shall Simco Machine, nor any of its officers,
              directors and employees, be held liable for anything arising out
              of or in any way connected with your use of this website whether
              such liability is under contract. Simco Machine, including its
              officers, directors and employees shall not be held liable for any
              indirect, consequential or special liability arising out of or in
              any way related to your use of this website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              5. Governing Law
            </h2>
            <p>
              These Terms will be governed by and interpreted in accordance with
              the laws of the jurisdiction in which Simco Machine operates, and
              you submit to the non-exclusive jurisdiction of the state and
              federal courts located in that region for the resolution of any
              disputes.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

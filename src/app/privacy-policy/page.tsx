import React from "react";

export const metadata = {
  title: "Privacy Policy | Simco Machine",
  description:
    "Privacy Policy for Simco Machine - Learn how we collect, use, and protect your data.",
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white py-20 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 border-b-2 border-gray-900 pb-4">
          Privacy Policy
        </h1>

        <div className="space-y-8 text-gray-700 leading-relaxed text-lg">
          <section>
            <p className="font-medium text-gray-900">
              Effective Date: January 13, 2026
            </p>
            <p className="mt-4">
              At Simco Machine, accessible from simcomachine.com, one of our
              main priorities is the privacy of our visitors. This Privacy
              Policy document contains types of information that is collected
              and recorded by Simco Machine and how we use it.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              1. Information We Collect
            </h2>
            <p>
              We collect information that you provide directly to us when you
              fill out our quote request forms, contact us via email, or use our
              specialized pump selection tools. This may include:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Contact Information (Name, Email, Phone Number)</li>
              <li>Company Information</li>
              <li>Application Details and Technical Requirements</li>
              <li>Communication preferences</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              2. How We Use Your Information
            </h2>
            <p>
              We use the collected information in various ways, including to:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Provide, operate, and maintain our website</li>
              <li>Improve, personalize, and expand our website and services</li>
              <li>Understand and analyze how you use our website</li>
              <li>
                Develop new products, services, features, and functionality
              </li>
              <li>
                Communicate with you to provide technical support and quotes
              </li>
              <li>Send you emails regarding your inquiries</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              3. Log Files
            </h2>
            <p>
              Simco Machine follows a standard procedure of using log files.
              These files log visitors when they visit websites. Every hosting
              company does this as part of hosting services' analytics. The
              information collected by log files includes internet protocol (IP)
              addresses, browser type, Internet Service Provider (ISP), date and
              time stamp, referring/exit pages, and possibly the number of
              clicks.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              4. Cookies and Web Beacons
            </h2>
            <p>
              Like any other website, Simco Machine uses "cookies". These
              cookies are used to store information including visitors'
              preferences, and the pages on the website that the visitor
              accessed or visited. The information is used to optimize the
              users' experience by customizing our web page content based on
              visitors' browser type and/or other information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              5. Third-Party Privacy Policies
            </h2>
            <p>
              Simco Machine's Privacy Policy does not apply to other advertisers
              or websites. Thus, we are advising you to consult the respective
              Privacy Policies of these third-party ad servers for more detailed
              information. It may include their practices and instructions about
              how to opt-out of certain options.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              6. Consent
            </h2>
            <p>
              By using our website, you hereby consent to our Privacy Policy and
              agree to its terms.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

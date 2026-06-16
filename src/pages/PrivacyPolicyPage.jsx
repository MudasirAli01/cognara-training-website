import React from 'react';
import Navbar from '../Cognara_components/components/Header';
import Footer from '../Cognara_components/components/Footer';

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <section className="py-20 sm:py-28 px-4 sm:px-6 md:px-12 lg:px-20 min-h-screen bg-gray-50" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-3xl shadow-lg border border-gray-100">
          <h1 className="font-bold text-[#0A2647] mb-8 text-3xl sm:text-4xl md:text-5xl">Privacy Policy</h1>
          <div className="prose prose-lg text-[#5A6C7D] max-w-none">
            <p className="mb-6">
              <strong>Last Updated: June 15, 2026</strong>
            </p>
            <p className="mb-6">
              Cognara Training ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information when you visit our website or use our services. We are bound by the Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs).
            </p>

            <h2 className="text-2xl font-semibold text-[#0A2647] mt-10 mb-4">1. Information We Collect</h2>
            <p className="mb-4">We may collect personal information that you voluntarily provide to us when you:</p>
            <ul className="list-disc pl-6 mb-6">
              <li>Register for our training programs, workshops, or consulting services.</li>
              <li>Subscribe to our newsletters or updates.</li>
              <li>Contact us via our website, email, or phone.</li>
              <li>Engage with our immersive workplace learning or legal knowledge platforms.</li>
            </ul>
            <p className="mb-6">This information may include your name, email address, phone number, company name, job title, and payment details.</p>

            <h2 className="text-2xl font-semibold text-[#0A2647] mt-10 mb-4">2. How We Use Your Information</h2>
            <p className="mb-4">We use the personal information we collect to:</p>
            <ul className="list-disc pl-6 mb-6">
              <li>Provide, operate, and maintain our training and consulting services.</li>
              <li>Process your transactions and manage your registrations.</li>
              <li>Communicate with you, including sending updates, promotional materials, and support messages.</li>
              <li>Improve our website, services, and educational offerings.</li>
              <li>Comply with our legal and regulatory obligations.</li>
            </ul>

            <h2 className="text-2xl font-semibold text-[#0A2647] mt-10 mb-4">3. Disclosure of Personal Information</h2>
            <p className="mb-4">We may disclose your personal information to:</p>
            <ul className="list-disc pl-6 mb-6">
              <li>Third-party service providers who assist us in operating our website, conducting our business, or servicing you (e.g., payment processors, hosting services).</li>
              <li>Professional advisers, such as lawyers, auditors, and accountants.</li>
              <li>Law enforcement agencies, regulatory bodies, or other parties if required by Australian law.</li>
            </ul>
            <p className="mb-6">We do not sell, trade, or otherwise transfer your personal information to outside parties without your consent, except as outlined in this policy.</p>

            <h2 className="text-2xl font-semibold text-[#0A2647] mt-10 mb-4">4. Data Security</h2>
            <p className="mb-6">We implement reasonable security measures to protect your personal information from unauthorized access, use, alteration, or disclosure. However, please be aware that no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.</p>

            <h2 className="text-2xl font-semibold text-[#0A2647] mt-10 mb-4">5. Access and Correction</h2>
            <p className="mb-6">Under the Australian Privacy Principles, you have the right to request access to the personal information we hold about you and to request corrections if you believe the information is inaccurate, out of date, incomplete, irrelevant, or misleading. To make a request, please contact us using the details below.</p>

            <h2 className="text-2xl font-semibold text-[#0A2647] mt-10 mb-4">6. Changes to This Privacy Policy</h2>
            <p className="mb-6">We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. Any changes will be posted on this page with an updated "Last Updated" date.</p>

            <h2 className="text-2xl font-semibold text-[#0A2647] mt-10 mb-4">7. Contact Us</h2>
            <p className="mb-6">If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at:</p>
            <p>
              <strong>Cognara Training</strong><br />
              Email: info@cognaratraining.com<br />
              (Please refer to our Contact Us page for further details)
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

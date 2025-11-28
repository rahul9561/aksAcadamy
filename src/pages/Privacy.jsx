export default function Privacy() {
  return (
    <div className="min-h-screen bg-[#0d0d0d] text-gray-300 py-16 px-6">
      <div className="max-w-4xl mx-auto">

        {/* PAGE TITLE */}
        <h1 className="text-4xl font-bold text-white mb-6 text-center">
          Privacy Policy
        </h1>
        <p className="text-gray-400 text-center mb-12">
          Last updated: January 2025
        </p>

        {/* SECTION 1 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-white mb-3">
            1. Information We Collect
          </h2>
          <p className="text-gray-400 leading-7">
            We collect information you provide directly to us, such as when you create an account,
            enroll in courses, contact support, or make a purchase. This may include your name, email,
            payment details, and usage data.
          </p>
        </section>

        {/* SECTION 2 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-white mb-3">
            2. How We Use Your Information
          </h2>
          <ul className="list-disc list-inside space-y-2 text-gray-400">
            <li>To provide and improve our learning services</li>
            <li>To process payments and verify accounts</li>
            <li>To send course updates and notifications</li>
            <li>To analyze user behavior and enhance platform performance</li>
          </ul>
        </section>

        {/* SECTION 3 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-white mb-3">
            3. Sharing of Information
          </h2>
          <p className="text-gray-400 leading-7">
            We do not sell your personal information. We may share data with trusted partners who help
            operate the platform—such as payment processors, analytics providers, and hosting services.
          </p>
        </section>

        {/* SECTION 4 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-white mb-3">
            4. Cookies & Tracking Technologies
          </h2>
          <p className="text-gray-400 leading-7">
            We use cookies to improve your experience, analyze traffic, and personalize content.
            You can modify cookie settings in your browser at any time.
          </p>
        </section>

        {/* SECTION 5 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-white mb-3">
            5. Data Security
          </h2>
          <p className="text-gray-400 leading-7">
            We use encryption, secure servers, and advanced security protocols to protect your data.
            However, no method of transmission is completely secure.
          </p>
        </section>

        {/* SECTION 6 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-white mb-3">
            6. Your Rights
          </h2>
          <ul className="list-disc list-inside space-y-2 text-gray-400">
            <li>Access, update, or delete your data</li>
            <li>Opt-out of email and notifications</li>
            <li>Request a copy of the information we store</li>
          </ul>
        </section>

        {/* SECTION 7 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-white mb-3">
            7. Changes to This Policy
          </h2>
          <p className="text-gray-400 leading-7">
            We may update this Privacy Policy from time to time. Changes will be posted on this page
            with a revised update date.
          </p>
        </section>

        {/* CONTACT */}
        <section>
          <h2 className="text-xl font-semibold text-white mb-3">
            Contact Us
          </h2>
          <p className="text-gray-400 leading-7">
            If you have questions about this Privacy Policy, please reach out:
          </p>

          <p className="text-[#0ea5e9] mt-2">
            info@aksglobaltech.com
          </p>
        </section>

      </div>
    </div>
  );
}

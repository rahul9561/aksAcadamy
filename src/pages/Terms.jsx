export default function Terms() {
  return (
    <div className="min-h-screen bg-[#0d0d0d] text-gray-300 py-16 px-6">
      <div className="max-w-4xl mx-auto">

        {/* TITLE */}
        <h1 className="text-4xl font-bold text-white mb-6 text-center">
          Terms & Conditions
        </h1>
        <p className="text-gray-400 text-center mb-12">
          Last updated: January 2025
        </p>

        {/* INTRO */}
        <section className="mb-10">
          <p className="text-gray-400 leading-7">
            By accessing or using our platform, you agree to comply with these Terms & Conditions.
            If you do not agree, please discontinue using our services immediately.
          </p>
        </section>

        {/* SECTION 1 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-white mb-3">
            1. Use of Our Service
          </h2>
          <p className="text-gray-400 leading-7">
            You must use the platform responsibly and follow all applicable laws. You agree not to:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-400 mt-3">
            <li>Engage in fraudulent or harmful activities</li>
            <li>Disrupt or damage our systems or network</li>
            <li>Share your account credentials with others</li>
            <li>Use the service for illegal or unauthorized purposes</li>
          </ul>
        </section>

        {/* SECTION 2 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-white mb-3">
            2. Accounts & Responsibilities
          </h2>
          <p className="text-gray-400 leading-7">
            You are responsible for maintaining the confidentiality of your account and password.
            Any actions taken under your account will be considered your responsibility.
          </p>
        </section>

        {/* SECTION 3 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-white mb-3">
            3. Course Enrollment & Payments
          </h2>
          <p className="text-gray-400 leading-7">
            When enrolling in a course, you agree to pay all applicable fees. All purchases are final
            unless otherwise stated in our Refund Policy.
          </p>
        </section>

        {/* SECTION 4 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-white mb-3">
            4. Intellectual Property
          </h2>
          <p className="text-gray-400 leading-7">
            All course content, videos, graphics, and materials are owned by TechLearn or our instructors.
            You may not copy, distribute, or share course content without permission.
          </p>
        </section>

        {/* SECTION 5 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-white mb-3">
            5. Termination
          </h2>
          <p className="text-gray-400 leading-7">
            We reserve the right to suspend or terminate your account if you violate these terms
            or engage in any harmful behavior.
          </p>
        </section>

        {/* SECTION 6 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-white mb-3">
            6. Limitation of Liability
          </h2>
          <p className="text-gray-400 leading-7">
            We are not responsible for any losses, damages, or interruptions caused by technical
            issues, third-party failures, or misuse of our platform.
          </p>
        </section>

        {/* SECTION 7 */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-white mb-3">
            7. Changes to Terms
          </h2>
          <p className="text-gray-400 leading-7">
            We may update these Terms & Conditions at any time. Continued use of the platform
            means you accept the updated terms.
          </p>
        </section>

        {/* CONTACT */}
        <section>
          <h2 className="text-xl font-semibold text-white mb-3">
            Contact Us
          </h2>
          <p className="text-gray-400 leading-7">
            If you have any questions regarding these Terms, please contact us:
          </p>
          <p className="text-[#0ea5e9] mt-2">
            info@aksglobaltech.com
          </p>
        </section>

      </div>
    </div>
  );
}

export const metadata = { title: 'Privacy Policy - CareTaker' };

export default function PrivacyPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 prose prose-sm prose-headings:font-[family-name:var(--font-family-heading)]">
        <h1 className="text-4xl font-bold text-dark-900">Privacy Policy</h1>
        <p className="text-dark-500">Last updated: May 2026</p>

        <h2>1. Information We Collect</h2>
        <ul>
          <li><strong>Personal:</strong> Name, email, phone number, registration ID, hostel details.</li>
          <li><strong>Booking:</strong> Storage/shuttle booking details, payment information.</li>
          <li><strong>Location:</strong> Driver location data (for shuttle tracking only).</li>
          <li><strong>Usage:</strong> Browser type, pages visited, time spent.</li>
        </ul>

        <h2>2. How We Use Your Data</h2>
        <ul>
          <li>Process and manage your bookings</li>
          <li>Send booking confirmations and updates via email</li>
          <li>Provide real-time shuttle tracking</li>
          <li>Improve our services and user experience</li>
          <li>Respond to support queries</li>
        </ul>

        <h2>3. Data Storage</h2>
        <p>Your data is stored securely using Supabase (PostgreSQL) with encryption at rest. Firebase is used only for real-time tracking data that is temporary in nature.</p>

        <h2>4. Data Sharing</h2>
        <p>We do NOT sell your personal data. Data is shared only with:</p>
        <ul>
          <li>Razorpay (for payment processing)</li>
          <li>Assigned drivers (name and pickup location only, for shuttle service)</li>
        </ul>

        <h2>5. Your Rights</h2>
        <ul>
          <li>Access your personal data at any time via your dashboard</li>
          <li>Request data deletion by contacting support</li>
          <li>Opt out of marketing communications</li>
        </ul>

        <h2>6. Cookies</h2>
        <p>We use essential cookies for authentication (JWT token). No third-party tracking cookies are used.</p>

        <h2>7. Security</h2>
        <p>We implement industry-standard security measures including HTTPS, JWT authentication, rate limiting, and input validation.</p>

        <h2>8. Contact</h2>
        <p>For privacy concerns, email us at <a href="mailto:privacy@caretaker.in" className="text-primary-600">privacy@caretaker.in</a>.</p>
      </div>
    </div>
  );
}

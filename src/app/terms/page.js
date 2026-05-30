export const metadata = { title: 'Terms & Conditions - CareTaker' };

export default function TermsPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 prose prose-sm prose-headings:font-[family-name:var(--font-family-heading)]">
        <h1 className="text-4xl font-bold text-dark-900">Terms & Conditions</h1>
        <p className="text-dark-500">Last updated: May 2026</p>

        <h2>1. Service Overview</h2>
        <p>CareTaker provides luggage storage and shuttle booking services exclusively for students of Lovely Professional University (LPU). By using our services, you agree to these terms.</p>

        <h2>2. Storage Service</h2>
        <ul>
          <li>The base package includes 1 Mattress, 2 Bags, 1 Pillow, 1 Blanket, and 1 Bucket + Mug Pair for 60 days.</li>
          <li>Each extra item costs ₹100. Extension beyond 60 days costs ₹50/day.</li>
          <li>Students must write the generated token number on the luggage sticker during pickup.</li>
          <li>Items must be claimed within the booked duration plus any extensions. Unclaimed items after 30 days of expiry may be disposed.</li>
          <li>CareTaker is not liable for items not disclosed during booking.</li>
        </ul>

        <h2>3. Shuttle Service</h2>
        <ul>
          <li>Shuttle bookings are subject to availability.</li>
          <li>Students must be ready at the pickup location at the scheduled time.</li>
          <li>A 15-minute grace period is provided; after that, the ride may be cancelled without refund.</li>
        </ul>

        <h2>4. Payments & Refunds</h2>
        <ul>
          <li>All payments are processed securely through Razorpay.</li>
          <li>Cancellations 24+ hours before pickup: full refund.</li>
          <li>Cancellations within 24 hours: 80% refund.</li>
          <li>No refund after pickup has occurred.</li>
        </ul>

        <h2>5. Liability</h2>
        <p>CareTaker takes all reasonable precautions (CCTV, locked storage, verified staff). However, liability is limited to the booking amount for any damages or losses.</p>

        <h2>6. Prohibited Items</h2>
        <p>The following items cannot be stored: hazardous materials, perishables, firearms, illegal substances, valuables over ₹50,000, and live animals.</p>

        <h2>7. Privacy</h2>
        <p>Your personal data is collected and processed in accordance with our Privacy Policy. We do not sell your data to third parties.</p>

        <h2>8. Contact</h2>
        <p>For queries related to these terms, reach us at <a href="mailto:support@caretaker.in" className="text-primary-600">support@caretaker.in</a>.</p>
      </div>
    </div>
  );
}

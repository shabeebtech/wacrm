import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy — Beebs CRM',
  description: 'Privacy Policy for Beebs CRM WhatsApp Business messaging.',
}

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
      <h1 className="text-2xl font-semibold tracking-tight">Privacy Policy</h1>
      <p className="mt-2 text-xs text-zinc-500">
        Last updated: December 18, 2026 · Beebs Tech (Beebs CRM)
      </p>

      <section className="mt-8 space-y-3">
        <h2 className="text-base font-semibold">1. Information We Collect</h2>
        <p>
          When you message our WhatsApp Business number (+91 90370 94143), we
          receive your WhatsApp phone number, profile display name, and the
          contents of messages or media you send so our team can respond to your
          inquiry.
        </p>
      </section>

      <section className="mt-6 space-y-3">
        <h2 className="text-base font-semibold">2. How We Use Information</h2>
        <p>
          We use this information solely to provide customer support, respond to
          your inquiries, manage ongoing service requests, and maintain
          conversation history within Beebs CRM. We do not sell your personal
          data to third parties.
        </p>
      </section>

      <section className="mt-6 space-y-3">
        <h2 className="text-base font-semibold">3. Data Storage & Security</h2>
        <p>
          Messages and contact records are stored in our access-controlled
          database with encrypted credentials and transport-layer security
          (HTTPS). Access is restricted to authorized team members.
        </p>
      </section>

      <section className="mt-6 space-y-3">
        <h2 className="text-base font-semibold">4. Data Deletion & Contact</h2>
        <p>
          You may request access to, correction of, or deletion of your
          WhatsApp conversation history and contact data at any time by
          emailing{' '}
          <a
            href="mailto:beebs4142@gmail.com"
            className="underline underline-offset-4"
          >
            beebs4142@gmail.com
          </a>
          .
        </p>
      </section>
    </main>
  )
}

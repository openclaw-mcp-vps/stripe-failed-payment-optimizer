import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Failed Payment Optimizer — Reduce Failed Payments with Smart Retry Logic',
  description: 'Analyzes Stripe failed payment patterns and implements intelligent retry strategies with customer communication automation for SaaS founders.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2b3f6444-9914-4076-86b6-07c885e698e5"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}

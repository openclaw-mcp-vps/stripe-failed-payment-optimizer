export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For SaaS Founders
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Reduce Failed Payments with{' '}
          <span className="text-[#58a6ff]">Smart Retry Logic</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Connect your Stripe account, analyze failed payment patterns, and automatically retry charges at the optimal moment — with personalized customer emails sent via Resend.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Recovering Revenue — $18/mo
        </a>
        <p className="text-xs text-[#484f58] mt-3">Cancel anytime. No contracts.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
        {[
          { title: 'Pattern Analysis', desc: 'Identify why payments fail — card expired, insufficient funds, network errors.' },
          { title: 'Exponential Backoff', desc: 'Retry at the right intervals to maximize recovery without annoying customers.' },
          { title: 'Automated Emails', desc: 'Send branded recovery emails via Resend at each retry stage automatically.' }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <h3 className="text-white font-semibold mb-2">{f.title}</h3>
            <p className="text-sm text-[#8b949e]">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$18</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Stripe webhook integration',
              'Configurable retry strategies',
              'Exponential backoff engine',
              'Automated Resend emails',
              'Payment analytics dashboard',
              'PostgreSQL analytics storage',
              'Unlimited failed payment events'
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does it connect to Stripe?',
              a: 'You register a webhook endpoint in your Stripe dashboard. We listen for payment_intent.payment_failed and invoice.payment_failed events and store the data for analysis.'
            },
            {
              q: 'What retry strategy does it use?',
              a: 'You configure retry windows per failure reason. The engine uses exponential backoff by default — retrying at 1, 3, 7, and 14 days — but every interval is fully customizable.'
            },
            {
              q: 'Do I need a Resend account?',
              a: 'Yes. You provide your Resend API key and a verified sending domain. We handle the email templating and scheduling automatically based on retry events.'
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="text-white font-semibold mb-2">{item.q}</p>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58]">
        &copy; {new Date().getFullYear()} Stripe Failed Payment Optimizer. All rights reserved.
      </footer>
    </main>
  )
}

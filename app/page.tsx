export default function Home() {
  const faqs = [
    {
      q: 'How does it detect production keys in dev?',
      a: 'You define environment rules and connect services via webhooks. We analyze traffic patterns and flag any production key usage outside its allowed environment in real time.'
    },
    {
      q: 'Which services are supported?',
      a: 'Any service that supports webhooks or HTTP traffic proxying — Stripe, Twilio, SendGrid, AWS, and more. Setup takes under 5 minutes per integration.'
    },
    {
      q: 'What happens when a violation is detected?',
      a: 'You receive an instant alert via email or Slack with the key fingerprint, environment context, and a recommended remediation step.'
    }
  ]

  return (
    <main className="min-h-screen px-4 py-16 max-w-3xl mx-auto">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          API Security
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Production Keys<br />From Leaking Into Dev
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto mb-8">
          Real-time monitoring that alerts your team the moment a production API key is used in a development or staging environment — before it becomes a breach.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start for $15/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">No credit card required for 7-day trial</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
        {[
          { icon: '🔍', title: 'Pattern Detection', desc: 'Identifies key fingerprints across environments automatically.' },
          { icon: '⚡', title: 'Real-Time Alerts', desc: 'Slack and email notifications within seconds of a violation.' },
          { icon: '🔗', title: 'Webhook Integrations', desc: 'Connect Stripe, AWS, Twilio and more in minutes.' }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="font-semibold text-white mb-1">{f.title}</div>
            <div className="text-[#8b949e] text-sm">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] text-sm mb-6">/month per workspace</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Unlimited API key rules',
              'Up to 10 service integrations',
              'Real-time Slack & email alerts',
              'Violation history & audit log',
              '7-day free trial'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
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
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{faq.q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{faq.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs border-t border-[#30363d] pt-8">
        &copy; {new Date().getFullYear()} API Key Environment Scanner. Built for security-conscious teams.
      </footer>
    </main>
  )
}

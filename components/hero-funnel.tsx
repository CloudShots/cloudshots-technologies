'use client'

import { useState, type FormEvent } from 'react'
import { CheckCircle2, Globe2, ServerCog, ShieldCheck } from 'lucide-react'

const trustPoints = [
  { icon: ShieldCheck, label: '99.99% uptime SLAs' },
  { icon: Globe2, label: 'Multi-region delivery' },
  { icon: ServerCog, label: 'Cisco lifecycle assets' },
]

const fieldClass =
  'w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-accent focus:ring-3 focus:ring-accent/20'
const labelClass = 'mb-1.5 block text-sm font-medium text-foreground'

export function HeroFunnel() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border bg-primary text-primary-foreground"
      aria-labelledby="hero-heading"
    >
      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: 'url(/enterprise-data-center.png)' }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-0 bg-gradient-to-br from-primary via-primary/95 to-primary/80"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24 lg:px-8">
        <div className="flex flex-col justify-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-1 text-xs font-medium tracking-wide">
            Enterprise IT Infrastructure Partner
          </span>
          <h1
            id="hero-heading"
            className="mt-5 font-heading text-4xl font-bold leading-[1.1] tracking-tight text-balance sm:text-5xl lg:text-[3.35rem]"
          >
            Zero-downtime connectivity and cloud infrastructure, engineered for global scale.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg text-pretty">
            CloudShots Technologies helps CIOs and IT directors unify enterprise
            telecom, cloud &amp; data centre operations, and Cisco lifecycle asset
            management under a single, compliance-ready delivery model across India
            and worldwide.
          </p>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {trustPoints.map((point) => (
              <li key={point.label} className="flex items-center gap-2 text-sm font-medium">
                <point.icon className="h-5 w-5 text-accent" aria-hidden="true" />
                {point.label}
              </li>
            ))}
          </ul>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-primary-foreground/15 pt-8">
            <div>
              <dt className="text-2xl font-bold text-accent">24/7</dt>
              <dd className="mt-1 text-xs text-primary-foreground/70">NOC monitoring</dd>
            </div>
            <div>
              <dt className="text-2xl font-bold text-accent">6+</dt>
              <dd className="mt-1 text-xs text-primary-foreground/70">Global regions</dd>
            </div>
            <div>
              <dt className="text-2xl font-bold text-accent">ISO</dt>
              <dd className="mt-1 text-xs text-primary-foreground/70">&amp; GDPR aligned</dd>
            </div>
          </dl>
        </div>

        <div id="contact" className="flex items-center scroll-mt-24">
          <div className="w-full rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-xl sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-center py-10 text-center">
                <CheckCircle2 className="h-12 w-12 text-accent" aria-hidden="true" />
                <h2 className="mt-4 font-heading text-xl font-bold">Request received</h2>
                <p className="mt-2 max-w-xs text-sm text-muted-foreground text-pretty">
                  A CloudShots enterprise architect will reach out within one business
                  day to schedule your infrastructure audit.
                </p>
              </div>
            ) : (
              <>
                <h2 className="font-heading text-xl font-bold tracking-tight sm:text-2xl">
                  Request your Enterprise Audit
                </h2>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Tell us about your environment. No obligation, complete confidentiality.
                </p>
                <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-1">
                    <label htmlFor="fullName" className={labelClass}>
                      Full name
                    </label>
                    <input id="fullName" name="fullName" type="text" required autoComplete="name" placeholder="Jane Doe" className={fieldClass} />
                  </div>
                  <div className="sm:col-span-1">
                    <label htmlFor="email" className={labelClass}>
                      Corporate email
                    </label>
                    <input id="email" name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className={fieldClass} />
                  </div>
                  <div className="sm:col-span-1">
                    <label htmlFor="company" className={labelClass}>
                      Company name
                    </label>
                    <input id="company" name="company" type="text" required autoComplete="organization" placeholder="Acme Corp" className={fieldClass} />
                  </div>
                  <div className="sm:col-span-1">
                    <label htmlFor="location" className={labelClass}>
                      Location (City / Country)
                    </label>
                    <input id="location" name="location" type="text" required placeholder="Bangalore, India" className={fieldClass} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="challenge" className={labelClass}>
                      Primary tech challenge
                    </label>
                    <textarea id="challenge" name="challenge" required rows={3} placeholder="e.g. Multi-region connectivity, Cisco hardware refresh, DR strategy..." className={`${fieldClass} resize-none`} />
                  </div>
                  <button
                    type="submit"
                    className="sm:col-span-2 inline-flex h-11 items-center justify-center rounded-lg bg-accent px-6 text-sm font-semibold text-accent-foreground shadow-sm transition-colors hover:bg-accent/90 focus-visible:ring-3 focus-visible:ring-accent/30"
                  >
                    Request Enterprise Audit
                  </button>
                  <p className="sm:col-span-2 text-center text-xs text-muted-foreground">
                    By submitting you agree to be contacted about your enterprise IT needs.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

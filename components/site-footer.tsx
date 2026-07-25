import { ShieldCheck, MapPin, Phone, Mail } from 'lucide-react'

const serviceLinks = [
  { label: 'Telecom Connectivity', href: '#connectivity' },
  { label: 'Cloud & Data Centre', href: '#cloud' },
  { label: 'Managed IT & Cisco', href: '#managed-it' },
  { label: 'Cyber Security', href: '#security' },
  { label: 'Backup & DR', href: '#dr' },
]

const marketLinks = [
  'India — Tier 1 & Tier 2',
  'USA & Canada',
  'Europe & Germany',
  'Australia',
  'Asia',
]

export function SiteFooter() {
  return (
    <footer
      className="bg-primary text-primary-foreground"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-accent text-accent-foreground">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-heading text-lg font-bold tracking-tight">
              CloudShots
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/70 text-pretty">
            Enterprise IT infrastructure, telecom, cloud, and security delivered
            with accountable SLAs across India and worldwide.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">
            Services
          </h3>
          <ul className="mt-4 space-y-2.5">
            {serviceLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">
            Markets Served
          </h3>
          <ul className="mt-4 space-y-2.5">
            {marketLinks.map((market) => (
              <li key={market} className="text-sm text-primary-foreground/80">
                {market}
              </li>
            ))}
          </ul>
        </div>

        <address className="not-italic">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">
            Contact
          </h3>
          <ul className="mt-4 space-y-3.5 text-sm text-primary-foreground/80">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span>
                88/26, Thavarekere Main Road, BTM 1st Stage, Bangalore – 560029
              </span>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <a href="tel:+919342427054" className="transition-colors hover:text-accent">
                +91 93424 27054
              </a>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <a
                href="mailto:mgajendrakumar856@gmail.com"
                className="break-all transition-colors hover:text-accent"
              >
                mgajendrakumar856@gmail.com
              </a>
            </li>
          </ul>
        </address>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-primary-foreground/60 sm:flex-row sm:px-6 lg:px-8">
          <p>&copy; {new Date().getFullYear()} CloudShots Technologies. All rights reserved.</p>
          <p>ISO 27001 &amp; GDPR aligned · Serving PAN India &amp; Global Enterprises</p>
        </div>
      </div>
    </footer>
  )
}

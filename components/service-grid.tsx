import {
  Network,
  Cloud,
  ServerCog,
  ShieldCheck,
  DatabaseBackup,
  ArrowRight,
} from 'lucide-react'

const services = [
  {
    icon: Network,
    title: 'Telecom Enterprise Connectivity',
    description:
      'Carrier-grade voice and data networks with SD-WAN, MPLS, and dedicated internet access. Resilient multi-region links engineered for low latency and guaranteed throughput.',
    points: ['SD-WAN & MPLS', 'Enterprise voice (SIP)', 'Redundant last-mile'],
    href: '#connectivity',
  },
  {
    icon: Cloud,
    title: 'Cloud Services & Data Centre',
    description:
      'Hybrid and multi-cloud architecture, colocation, and managed data centre operations. Migration, orchestration, and cost governance across AWS, Azure, and private cloud.',
    points: ['Hybrid & multi-cloud', 'Colocation & hosting', 'Migration & FinOps'],
    href: '#cloud',
  },
  {
    icon: ServerCog,
    title: 'Managed IT, Networking & Cisco',
    description:
      'End-to-end managed services and Cisco lifecycle asset management — procurement, deployment, patching, and retirement of enterprise networking and hardware estates.',
    points: ['Cisco lifecycle mgmt', 'Hardware procurement', '24/7 NOC support'],
    href: '#managed-it',
  },
  {
    icon: ShieldCheck,
    title: 'Cyber Security & ITeS Compliance',
    description:
      'Zero-trust security frameworks, SOC monitoring, and continuous compliance for ISO 27001, GDPR, and industry mandates. Threat detection, response, and audit readiness.',
    points: ['Zero-trust & SOC', 'ISO 27001 / GDPR', 'Threat detection'],
    href: '#security',
  },
  {
    icon: DatabaseBackup,
    title: 'Backup & Disaster Recovery',
    description:
      'Business-continuity engineering with immutable backups, automated failover, and tested RTO/RPO targets. Multi-site replication that protects against outages and ransomware.',
    points: ['Immutable backups', 'Automated failover', 'Tested RTO / RPO'],
    href: '#dr',
  },
]

export function ServiceGrid() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-border bg-background py-16 lg:py-24"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="solutions" className="max-w-2xl scroll-mt-24">
          <span className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">
            Solution Engine
          </span>
          <h2
            id="services-heading"
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            One accountable partner across your entire IT stack
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
            Every CloudShots service cluster is delivered with defined SLAs,
            documented runbooks, and dedicated architects — so enterprise teams
            consolidate vendors without compromising depth.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              id={service.href.replace('#', '')}
              className="group flex scroll-mt-24 flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:border-accent/50 hover:shadow-md"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/5 text-primary">
                <service.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold tracking-tight">
                {service.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {service.points.map((point) => (
                  <li
                    key={point}
                    className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    {point}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent/80"
                aria-label={`Discuss ${service.title}`}
              >
                Discuss this solution
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </article>
          ))}

          <article className="flex flex-col justify-center rounded-2xl border border-dashed border-accent/40 bg-accent/5 p-6">
            <h3 className="font-heading text-lg font-bold tracking-tight">
              Not sure where the gaps are?
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              Book a complimentary enterprise infrastructure audit and receive a
              prioritized remediation roadmap within five business days.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex h-10 w-fit items-center justify-center rounded-lg bg-accent px-5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
            >
              Request Enterprise Audit
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}

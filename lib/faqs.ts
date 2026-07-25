export type Faq = {
  question: string
  answer: string
}

export const faqs: Faq[] = [
  {
    question: 'What service-level agreements (SLAs) do you offer for enterprise connectivity?',
    answer:
      'CloudShots Technologies provides tiered SLAs up to 99.99% availability for core connectivity, with guaranteed mean-time-to-repair (MTTR) windows, proactive 24/7 NOC monitoring, and financially backed uptime credits. SLA terms are documented per service and reviewed quarterly against measured performance.',
  },
  {
    question: 'How do you deliver reliable multi-region connectivity across India and globally?',
    answer:
      'We engineer resilient networks using SD-WAN overlays, diverse MPLS and dedicated internet access circuits, and redundant last-mile providers. Traffic is intelligently routed across multiple points of presence in India (Tier 1 and Tier 2 cities) and international regions including the USA, Canada, Europe, Germany, Australia, and Asia to minimize latency and eliminate single points of failure.',
  },
  {
    question: 'Are your services compliant with ISO 27001 and GDPR?',
    answer:
      'Yes. Our delivery frameworks are aligned to ISO 27001 information security management and GDPR data-protection requirements. We implement zero-trust access controls, encryption in transit and at rest, continuous SOC monitoring, and maintain audit-ready documentation to support customer compliance obligations across regulated industries.',
  },
  {
    question: 'Can you manage legacy network hardware migrations and Cisco lifecycle assets?',
    answer:
      'Absolutely. CloudShots provides full Cisco lifecycle asset management — from procurement and staging to configuration, phased migration, and end-of-life retirement. We plan legacy-to-modern network migrations with rollback-ready runbooks and maintenance windows designed to achieve zero unplanned downtime.',
  },
  {
    question: 'What are your backup and disaster recovery RTO and RPO targets?',
    answer:
      'We design business-continuity solutions around your specific recovery objectives, commonly delivering Recovery Time Objectives (RTO) of under one hour and Recovery Point Objectives (RPO) of minutes. Solutions include immutable backups, multi-site replication, automated failover, and scheduled recovery drills to validate readiness against outages and ransomware.',
  },
  {
    question: 'How quickly can CloudShots onboard a new enterprise client?',
    answer:
      'Onboarding begins with a complimentary infrastructure audit, typically completed within five business days, followed by a prioritized remediation roadmap. Depending on scope, initial managed services and monitoring can be live within two to four weeks, with connectivity provisioning timelines dependent on regional carrier availability.',
  },
]

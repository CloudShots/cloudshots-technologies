import { faqs } from '@/lib/faqs'

const siteUrl = 'https://cloudshots.co.in'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['ProfessionalService', 'Organization'],
      '@id': `${siteUrl}/#organization`,
      name: 'CloudShots Technologies',
      alternateName: 'CloudShots',
      url: siteUrl,
      description:
        'Enterprise IT firm providing telecom connectivity, cloud & data centre solutions, managed IT services, Cisco lifecycle management, cyber security, and backup & disaster recovery across India and globally.',
      email: 'mgajendrakumar856@gmail.com',
      telephone: '+91-9342427054',
      priceRange: '$$$',
      areaServed: [
        { '@type': 'Country', name: 'India' },
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Country', name: 'Canada' },
        { '@type': 'Country', name: 'Germany' },
        { '@type': 'Country', name: 'Australia' },
        { '@type': 'Place', name: 'Europe' },
        { '@type': 'Place', name: 'Asia' },
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: '88/26, Thavarekere Main Road, BTM 1st Stage',
        addressLocality: 'Bangalore',
        addressRegion: 'Karnataka',
        postalCode: '560029',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 12.9165,
        longitude: 77.6101,
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-9342427054',
        email: 'mgajendrakumar856@gmail.com',
        contactType: 'sales',
        areaServed: ['IN', 'US', 'CA', 'DE', 'AU', 'EU', 'Asia'],
        availableLanguage: ['English', 'Hindi'],
      },
      knowsAbout: [
        'Telecom Enterprise Connectivity',
        'Cloud Services',
        'Data Centre Solutions',
        'Managed IT Services',
        'Cisco Lifecycle Management',
        'Cyber Security',
        'ISO 27001 Compliance',
        'GDPR Compliance',
        'Backup and Disaster Recovery',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Enterprise IT Services',
        itemListElement: [
          'Telecom Enterprise Connectivity (Voice & Data)',
          'Cloud Services & Data Centre Solutions',
          'Managed IT Services, Networking, Hardware & Cisco Products',
          'Cyber Security & ITeS Compliance',
          'Backup and Disaster Recovery',
        ].map((name) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name },
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'CloudShots Technologies',
      publisher: { '@id': `${siteUrl}/#organization` },
      inLanguage: 'en',
    },
    {
      '@type': 'FAQPage',
      '@id': `${siteUrl}/#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ],
}

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

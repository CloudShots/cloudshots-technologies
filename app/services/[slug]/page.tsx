import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, Phone, Mail, MapPin } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { LeadForm } from '@/components/lead-form';
import { StructuredData } from '@/components/structured-data';
import {
  services,
  getAllServicePages,
  getServiceBySlug,
  metroCities,
} from '@/lib/services';

export function generateStaticParams() {
  return getAllServicePages().map((page) => ({
    slug: page.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getAllServicePages().find((p) => p.slug === slug);
  if (!page) return { title: 'Service Not Found' };

  const service = services.find((s) => slug.startsWith(s.slug));
  const baseTitle = service?.title || 'Cloud Services';
  const title = page.city
    ? `${baseTitle} in ${page.city} | CloudShots Technologies`
    : `${baseTitle} | CloudShots Technologies`;
  const description = page.city
    ? `Professional ${baseTitle.toLowerCase()} in ${page.city}. CloudShots Technologies delivers enterprise cloud solutions with certified experts. Get a free consultation today.`
    : service?.shortDescription || 'Enterprise cloud consulting and managed services.';

  return {
    title,
    description,
    alternates: {
      canonical: `/services/${slug}`,
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getAllServicePages().find((p) => p.slug === slug);
  if (!page) notFound();

  const service = services.find((s) => slug.startsWith(s.slug));
  if (!service) notFound();

  const city = page.city;

  const heading = city
    ? `${service.title} in ${city}`
    : service.title;

  const subheading = city
    ? `Looking for reliable ${service.title.toLowerCase()} in ${city}? CloudShots Technologies delivers enterprise-grade cloud solutions with certified experts and 24/7 support.`
    : service.shortDescription;

  const faqForPage = [
    {
      question: `Do you offer ${service.title.toLowerCase()} in ${city || 'Bangalore'}?`,
      answer: `Yes, CloudShots Technologies provides ${service.title.toLowerCase()} ${city ? `in ${city} and across all major Indian metro cities` : 'across all major Indian metro cities'}. Our certified cloud engineers are available for both remote and on-site engagements.`,
    },
    {
      question: `How much does ${service.title.toLowerCase()} cost?`,
      answer: `The cost of ${service.title.toLowerCase()} depends on the scope and complexity of your project. We offer a free consultation to assess your needs and provide a detailed quote. Contact us to get started.`,
    },
    {
      question: `How quickly can you start?`,
      answer: `We can typically begin within 1-2 business days after the initial consultation. For urgent requirements, we offer expedited onboarding to meet your timeline.`,
    },
  ];

  const pageStructuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        name: `CloudShots Technologies - ${service.title}`,
        description: subheading,
        url: `https://cloudshotstechnologies.com/services/${slug}`,
        telephone: '+91 9342427054',
        email: 'mgajendrakumar856@gmail.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '88/26, Thavarekere Main Road, BTM 1st Stage',
          addressLocality: 'Bangalore',
          addressRegion: 'Karnataka',
          postalCode: '560029',
          addressCountry: 'IN',
        },
        areaServed: city
          ? { '@type': 'City', name: city }
          : metroCities.map((c) => ({ '@type': 'City', name: c })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqForPage.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageStructuredData) }}
      />

      <section className="bg-gradient-to-br from-brand-accent via-slate-900 to-brand-primary py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            <nav className="flex items-center gap-2 text-sm text-slate-400 mb-6">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/#services" className="hover:text-white transition-colors">
                Services
              </Link>
              <span>/</span>
              <span className="text-white">{heading}</span>
            </nav>
            <h1 className="text-3xl lg:text-5xl font-bold text-white leading-tight">
              {heading}
            </h1>
            <p className="mt-4 text-lg text-slate-300 max-w-2xl">{subheading}</p>
            <div className="mt-8">
              <Link
                href="#contact"
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'bg-brand-secondary hover:bg-brand-secondary/90 text-white font-semibold'
                )}
              >
                Get a Free Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">
                  About This Service
                </h2>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {service.longDescription}
                </p>
                {city && (
                  <p className="text-slate-600 leading-relaxed text-lg mt-4">
                    Based in Bangalore, we serve clients across {city} and all major Indian
                    metro cities. Our team of certified cloud engineers is available for both
                    remote and on-site engagements to ensure your project succeeds.
                  </p>
                )}
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  Key Features
                </h3>
                <ul className="space-y-3">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-brand-primary shrink-0 mt-0.5" />
                      <span className="text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  Business Benefits
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.benefits.map((benefit, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                    >
                      <p className="text-slate-700 text-sm font-medium">{benefit}</p>
                    </div>
                  ))}
                </div>
              </div>

              {city && (
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    Other Cities We Serve
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {metroCities
                      .filter((c) => c !== city)
                      .map((c) => (
                        <Link
                          key={c}
                          href={`/services/${service.slug}-${c.toLowerCase().replace(/\s+/g, '-')}`}
                          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 hover:border-brand-primary hover:text-brand-primary transition-colors"
                        >
                          {service.title} in {c}
                        </Link>
                      ))}
                  </div>
                </div>
              )}
            </div>

            <div id="contact">
              <LeadForm />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-brand-accent text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <Phone className="h-6 w-6 text-brand-secondary" />
              <div>
                <p className="text-sm text-slate-400">Call us</p>
                <a href="tel:+919342427054" className="font-semibold hover:text-brand-secondary transition-colors">
                  +91 9342427054
                </a>
              </div>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-3">
              <Mail className="h-6 w-6 text-brand-secondary" />
              <div>
                <p className="text-sm text-slate-400">Email us</p>
                <a href="mailto:mgajendrakumar856@gmail.com" className="font-semibold hover:text-brand-secondary transition-colors">
                  mgajendrakumar856@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-3">
              <MapPin className="h-6 w-6 text-brand-secondary" />
              <div>
                <p className="text-sm text-slate-400">Visit us</p>
                <p className="font-semibold">BTM 1st Stage, Bangalore &ndash; 560029</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

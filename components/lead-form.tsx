'use client';

import { useState } from 'react';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { submitLead, type LeadResult } from '@/app/actions/submit-lead';

const techNeeds = [
  'Cloud Migration',
  'AWS Managed Services',
  'Azure Managed Services',
  'Google Cloud Managed Services',
  'DevOps Automation',
  'Kubernetes Consulting',
  'Cloud Security',
  'Cloud Cost Optimization',
  'Data Engineering',
  'AI & ML Services',
  'Disaster Recovery',
  'Cloud Infrastructure Audit',
];

export function LeadForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<LeadResult | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setResult(null);

    const formData = new FormData(event.currentTarget);
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      company: formData.get('company') as string,
      city: formData.get('city') as string,
      techNeed: formData.get('techNeed') as string,
    };

    const res = await submitLead(data);
    setResult(res);
    setIsSubmitting(false);

    if (res.success) {
      (event.target as HTMLFormElement).reset();
    }
  }

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-brand-primary px-6 py-5">
          <h3 className="text-xl font-bold text-white">Get a Free Consultation</h3>
          <p className="text-blue-100 text-sm mt-1">
            Tell us about your project and we&apos;ll get back within one business day.
          </p>
        </div>

        <div className="p-6 space-y-4">
          {result && (
            <div
              className={`flex items-start gap-3 rounded-lg p-4 text-sm ${
                result.success
                  ? 'bg-green-50 text-green-800 border border-green-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}
            >
              {result.success ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              )}
              <p>{result.message}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-slate-700 font-medium">
                Full Name
              </Label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="John Doe"
                required
                disabled={isSubmitting}
                className="border-slate-300 focus:border-brand-primary focus:ring-brand-primary"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-700 font-medium">
                Corporate Email
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="john@company.com"
                required
                disabled={isSubmitting}
                className="border-slate-300 focus:border-brand-primary focus:ring-brand-primary"
              />
              <p className="text-xs text-slate-500">
                Please use your work email. Free email addresses are not accepted.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="company" className="text-slate-700 font-medium">
                Company Name
              </Label>
              <Input
                id="company"
                name="company"
                type="text"
                placeholder="Acme Corporation"
                required
                disabled={isSubmitting}
                className="border-slate-300 focus:border-brand-primary focus:ring-brand-primary"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="city" className="text-slate-700 font-medium">
                City
              </Label>
              <Input
                id="city"
                name="city"
                type="text"
                placeholder="Bangalore"
                required
                disabled={isSubmitting}
                className="border-slate-300 focus:border-brand-primary focus:ring-brand-primary"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="techNeed" className="text-slate-700 font-medium">
                Technology Need
              </Label>
              <select
                id="techNeed"
                name="techNeed"
                required
                disabled={isSubmitting}
                defaultValue=""
                className="flex h-10 w-full rounded-md border border-slate-300 bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="" disabled>
                  Select a service...
                </option>
                {techNeeds.map((need) => (
                  <option key={need} value={need}>
                    {need}
                  </option>
                ))}
              </select>
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white font-semibold h-12"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Request Free Consultation'
              )}
            </Button>
          </form>

          <p className="text-xs text-center text-slate-500">
            Your information is secure and will never be shared with third parties.
          </p>
        </div>
      </div>
    </div>
  );
}

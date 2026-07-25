'use server';

import { createClient } from '@supabase/supabase-js';

export type LeadFormData = {
  name: string;
  email: string;
  company: string;
  city: string;
  techNeed: string;
};

export type LeadResult = {
  success: boolean;
  message: string;
};

function isCorporateEmail(email: string): boolean {
  const blockedDomains = [
    'gmail.com',
    'yahoo.com',
    'hotmail.com',
    'outlook.com',
    'live.com',
    'aol.com',
    'icloud.com',
    'mail.com',
    'protonmail.com',
    'zoho.com',
    'yandex.com',
  ];
  const domain = email.split('@')[1]?.toLowerCase().trim();
  if (!domain) return false;
  return !blockedDomains.includes(domain);
}

export async function submitLead(formData: LeadFormData): Promise<LeadResult> {
  const name = formData.name?.trim();
  const email = formData.email?.trim().toLowerCase();
  const company = formData.company?.trim();
  const city = formData.city?.trim();
  const techNeed = formData.techNeed?.trim();

  if (!name || !email || !company || !city || !techNeed) {
    return { success: false, message: 'All fields are required.' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { success: false, message: 'Please enter a valid email address.' };
  }

  if (!isCorporateEmail(email)) {
    return {
      success: false,
      message: 'Please use a corporate email address. Free email providers are not accepted.',
    };
  }

  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

  try {
    const supabase = createClient(supabaseUrl, serviceRoleKey);

    const { error } = await supabase.from('leads').insert({
      name,
      email,
      company,
      city,
      tech_need: techNeed,
    });

    if (error) {
      console.error('Lead insert error:', error.message);
      return { success: false, message: 'Something went wrong. Please try again.' };
    }

    return {
      success: true,
      message: 'Thank you! Our team will reach out within one business day.',
    };
  } catch (err) {
    console.error('Lead submission error:', err);
    return { success: false, message: 'Something went wrong. Please try again.' };
  }
}

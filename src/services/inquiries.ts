import { site } from '@/config/site';
import { inquirySchema } from '@/schemas/inquiry';
import { getSupabaseClient } from '@/services/supabase';
import type { InquiryFormInput } from '@/types/inquiry';
import { buildMailtoUrl, buildWhatsAppUrl } from '@/utils/url';

export interface ValidatedInquiry {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  details: string;
}

export type ValidationResult =
  | { ok: true; isBot: boolean; data?: ValidatedInquiry }
  | {
      ok: false;
      message: string;
      fieldErrors: Partial<Record<keyof InquiryFormInput, string>>;
    };

export function preloadInquiryService(): void {
  void getSupabaseClient();
}

export function formatInquiryMessage(data: Partial<ValidatedInquiry>): string {
  return [
    `Hi ${site.name}, I would like to start a project.`,
    data.name?.trim() ? `Name: ${data.name.trim()}` : '',
    data.email?.trim() ? `Email: ${data.email.trim()}` : '',
    data.projectType ? `Project type: ${data.projectType}` : '',
    data.budget ? `Budget: ${data.budget}` : '',
    data.details?.trim() ? `Brief: ${data.details.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export function getInquiryLinks(data: Partial<ValidatedInquiry>) {
  const message = formatInquiryMessage(data);
  const subject = data.projectType
    ? `New ${site.name} Inquiry: ${data.projectType}${data.name?.trim() ? ` — ${data.name.trim()}` : ''}`
    : `New ${site.name} Project Inquiry`;

  return {
    whatsAppHref: buildWhatsAppUrl(site.whatsappNumber, message),
    emailHref: buildMailtoUrl(site.inquiryEmail, subject, message),
  };
}

export function validateInquiry(input: InquiryFormInput): ValidationResult {
  if (input.website && input.website.trim().length > 0) {
    return { ok: true, isBot: true };
  }

  const parsed = inquirySchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof InquiryFormInput, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof InquiryFormInput | undefined;
      if (key && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? 'Please review the highlighted fields.',
      fieldErrors,
    };
  }

  return { ok: true, isBot: false, data: parsed.data };
}

export async function backupInquiryToSupabase(data: ValidatedInquiry): Promise<void> {
  const client = await getSupabaseClient();
  if (!client) return;

  try {
    await client.from('inquiries').insert({
      name: data.name,
      email: data.email,
      project_type: data.projectType,
      budget: data.budget,
      details: data.details,
    });
  } catch {
    // Non-blocking backup log; primary inquiry goes directly via WhatsApp.
  }
}

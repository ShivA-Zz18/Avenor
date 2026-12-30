import { site } from '@/config/site';
import { inquirySchema } from '@/schemas/inquiry';
import { getSupabaseClient } from '@/services/supabase';
import type { InquiryFormInput, InquirySubmitResult } from '@/types/inquiry';

const SUBMISSION_COOLDOWN_MS = 30_000;
let lastSubmissionAt = 0;

export function preloadInquiryService(): void {
  void getSupabaseClient();
}

export async function submitInquiry(input: InquiryFormInput): Promise<InquirySubmitResult> {
  if (input.website && input.website.trim().length > 0) {
    // Silently absorb bot honeypot triggers without calling backend APIs.
    return { ok: true };
  }

  const now = Date.now();
  if (lastSubmissionAt > 0 && now - lastSubmissionAt < SUBMISSION_COOLDOWN_MS) {
    return {
      ok: false,
      message: 'Please wait a few seconds before submitting another inquiry.',
    };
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

  const client = await getSupabaseClient();
  if (!client) {
    return {
      ok: false,
      message: `Inquiry service is currently unavailable. Please email us directly at ${site.email}.`,
    };
  }

  try {
    const { error } = await client.from('inquiries').insert({
      name: parsed.data.name,
      email: parsed.data.email,
      project_type: parsed.data.projectType,
      budget: parsed.data.budget,
      details: parsed.data.details,
    });

    if (error) {
      return {
        ok: false,
        message:
          'Something went wrong sending your inquiry. Please try again or email us directly.',
      };
    }

    lastSubmissionAt = Date.now();
    return { ok: true };
  } catch {
    return {
      ok: false,
      message: 'Unable to reach our server right now. Please try again or email us directly.',
    };
  }
}

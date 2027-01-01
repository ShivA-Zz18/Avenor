import { site } from '@/config/site';
import { inquirySchema } from '@/schemas/inquiry';
import { getSupabaseClient } from '@/services/supabase';
import type { InquiryFormInput, InquirySubmitResult } from '@/types/inquiry';

const SUBMISSION_COOLDOWN_MS = 30_000;
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${encodeURIComponent(site.inquiryEmail)}`;
let lastSubmissionAt = 0;

export function preloadInquiryService(): void {
  void getSupabaseClient();
}

async function sendEmailInquiry(data: {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  details: string;
}): Promise<{ ok: boolean; needsActivation?: boolean }> {
  try {
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        _replyto: data.email,
        _subject: `New Avenor Inquiry: ${data.projectType} — ${data.name}`,
        _template: 'table',
        _captcha: 'false',
        project_type: data.projectType,
        budget: data.budget,
        message: data.details,
      }),
    });

    if (!response.ok) return { ok: false };

    const payload = (await response.json().catch(() => null)) as {
      success?: boolean | string;
      message?: string;
    } | null;

    if (payload?.success === true || payload?.success === 'true') {
      return { ok: true };
    }

    if (typeof payload?.message === 'string' && /activation|confirm/i.test(payload.message)) {
      return { ok: false, needsActivation: true };
    }

    return { ok: false };
  } catch {
    return { ok: false };
  }
}

async function saveToSupabase(data: {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  details: string;
}): Promise<boolean> {
  const client = await getSupabaseClient();
  if (!client) return false;

  try {
    const { error } = await client.from('inquiries').insert({
      name: data.name,
      email: data.email,
      project_type: data.projectType,
      budget: data.budget,
      details: data.details,
    });
    return !error;
  } catch {
    return false;
  }
}

export async function submitInquiry(input: InquiryFormInput): Promise<InquirySubmitResult> {
  if (input.website && input.website.trim().length > 0) {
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

  const [emailResult, supabaseSaved] = await Promise.all([
    sendEmailInquiry(parsed.data),
    saveToSupabase(parsed.data),
  ]);

  if (emailResult.ok || supabaseSaved) {
    lastSubmissionAt = Date.now();
    return { ok: true };
  }

  if (emailResult.needsActivation) {
    return {
      ok: false,
      message: `One-time verification email sent to ${site.inquiryEmail}. Please activate it, or use WhatsApp / email directly.`,
    };
  }

  return {
    ok: false,
    message: `Could not send your inquiry right now. Please try WhatsApp or email ${site.inquiryEmail} directly.`,
  };
}

import type { budgetRanges, projectTypes } from '@/config/site';

export type ProjectTypeOption = (typeof projectTypes)[number];
export type BudgetRangeOption = (typeof budgetRanges)[number];

export interface InquiryFormInput {
  name: string;
  email: string;
  projectType: ProjectTypeOption;
  budget: BudgetRangeOption;
  details: string;
  website?: string;
}

export type InquiryStatus = 'idle' | 'sending' | 'success' | 'error';

export type InquirySubmitResult =
  | { ok: true }
  | {
      ok: false;
      message: string;
      fieldErrors?: Partial<Record<keyof InquiryFormInput, string>>;
    };

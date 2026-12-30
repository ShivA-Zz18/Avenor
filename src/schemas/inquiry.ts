import { z } from 'zod/v3';
import { budgetRanges, projectTypes } from '@/config/site';

function stripControlChars(value: string, allowLineBreaks: boolean): string {
  let result = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code === 127) continue;
    if (code < 32) {
      if (allowLineBreaks && (code === 9 || code === 10 || code === 13)) {
        result += value[i];
      } else if (!allowLineBreaks) {
        result += ' ';
      }
      continue;
    }
    result += value[i];
  }
  return result.trim();
}

export function sanitizeSingleLine(value: string): string {
  return stripControlChars(value, false);
}

export function sanitizeMultiline(value: string): string {
  return stripControlChars(value, true);
}

export const inquirySchema = z.object({
  name: z
    .string()
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .min(1, 'Please enter your name.')
        .max(120, 'Name must be 120 characters or fewer.'),
    ),
  email: z
    .string()
    .transform((value) => sanitizeSingleLine(value).toLowerCase())
    .pipe(
      z
        .string()
        .min(5, 'Please enter a valid email address.')
        .max(254, 'Email must be 254 characters or fewer.')
        .email('Please enter a valid email address.'),
    ),
  projectType: z.enum(projectTypes, {
    errorMap: () => ({ message: 'Please select a valid project type.' }),
  }),
  budget: z.enum(budgetRanges, {
    errorMap: () => ({ message: 'Please select a valid budget range.' }),
  }),
  details: z
    .string()
    .transform(sanitizeMultiline)
    .pipe(
      z
        .string()
        .min(1, 'Please share a brief description of your project.')
        .max(5000, 'Project brief must be 5,000 characters or fewer.'),
    ),
  website: z.string().optional(),
});

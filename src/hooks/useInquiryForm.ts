import { useRef, useState, type FormEvent } from 'react';
import { budgetRanges, projectTypes } from '@/config/site';
import {
  backupInquiryToSupabase,
  getInquiryLinks,
  preloadInquiryService,
  validateInquiry,
} from '@/services/inquiries';
import type {
  BudgetRangeOption,
  InquiryFormInput,
  InquiryStatus,
  ProjectTypeOption,
} from '@/types/inquiry';

type FieldErrors = Partial<Record<keyof InquiryFormInput, string>>;

export function useInquiryForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState<ProjectTypeOption>(projectTypes[0]);
  const [budget, setBudget] = useState<BudgetRangeOption>(budgetRanges[0]);
  const [details, setDetails] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<InquiryStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const preloadedRef = useRef(false);

  const handleWarmup = () => {
    if (preloadedRef.current) return;
    preloadedRef.current = true;
    preloadInquiryService();
  };

  const clearFieldError = (field: keyof InquiryFormInput) => {
    if (!fieldErrors[field]) return;
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const links = getInquiryLinks({ name, email, projectType, budget, details });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setErrorMsg('');
    setFieldErrors({});

    const result = validateInquiry({
      name,
      email,
      projectType,
      budget,
      details,
      website,
    });

    if (!result.ok) {
      setStatus('error');
      setErrorMsg(result.message);
      setFieldErrors(result.fieldErrors);
      return;
    }

    if (!result.isBot && result.data) {
      const { whatsAppHref } = getInquiryLinks(result.data);
      window.open(whatsAppHref, '_blank', 'noopener,noreferrer');
      void backupInquiryToSupabase(result.data);
    }

    setStatus('success');
  };

  const handleReset = () => {
    setStatus('idle');
    setName('');
    setEmail('');
    setDetails('');
    setWebsite('');
    setErrorMsg('');
    setFieldErrors({});
  };

  return {
    name,
    setName,
    email,
    setEmail,
    projectType,
    setProjectType,
    budget,
    setBudget,
    details,
    setDetails,
    website,
    setWebsite,
    status,
    errorMsg,
    fieldErrors,
    whatsAppHref: links.whatsAppHref,
    emailHref: links.emailHref,
    handleWarmup,
    clearFieldError,
    handleSubmit,
    handleReset,
  };
}

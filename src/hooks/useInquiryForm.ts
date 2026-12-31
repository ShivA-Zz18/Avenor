import { useRef, useState, type FormEvent } from 'react';
import { budgetRanges, projectTypes } from '@/config/site';
import { preloadInquiryService, submitInquiry } from '@/services/inquiries';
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

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (status === 'sending') return;

    setStatus('sending');
    setErrorMsg('');
    setFieldErrors({});

    const result = await submitInquiry({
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
      setFieldErrors(result.fieldErrors ?? {});
      return;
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
    handleWarmup,
    clearFieldError,
    handleSubmit,
    handleReset,
  };
}

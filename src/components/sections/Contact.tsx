import { m } from 'framer-motion';
import { ArrowUpRight, Check, Mail, MessageCircle, Phone } from 'lucide-react';
import { budgetRanges, projectTypes, site } from '@/config/site';
import { fadeUp, viewportOnce } from '@/constants/motion';
import { useInquiryForm } from '@/hooks/useInquiryForm';
import type { BudgetRangeOption } from '@/types/inquiry';

const inputClass =
  'focus-ring w-full rounded-none border-b border-white/[0.12] bg-transparent px-0 py-4 text-[15px] text-text placeholder:text-muted transition-colors duration-500 ease-quiet hover:border-white/[0.38] focus:border-text';

export default function Contact() {
  const {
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
    whatsAppHref,
    emailHref,
    handleWarmup,
    clearFieldError,
    handleSubmit,
    handleReset,
  } = useInquiryForm();

  return (
    <section id="contact" className="bg-graphite pb-28 md:pb-36">
      <div className="hairline-fade" />
      <div className="container-x grid gap-16 pt-28 md:grid-cols-[0.85fr_1.15fr] md:gap-24 md:pt-36">
        <m.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <p className="eyebrow">Start a project / 05</p>
          <h2 className="display-heading mt-5 max-w-[11ch] text-5xl leading-[0.95] text-text md:text-7xl">
            Have a product in mind? Let&apos;s build it right.
          </h2>
          <p className="mt-8 max-w-[35ch] text-[15px] leading-[1.75] text-body">
            Tell us what you are building, where it needs to go, and what is currently in the way.
          </p>
          <div className="mt-12 space-y-5 text-[14px] text-body">
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring group flex w-fit items-center gap-3 rounded-sm text-text transition-colors duration-500 ease-quiet hover:text-[#25D366]"
            >
              <MessageCircle size={16} strokeWidth={1.25} className="text-[#25D366]" />
              WhatsApp {site.phone}
              <ArrowUpRight
                size={14}
                strokeWidth={1.25}
                aria-hidden="true"
                className="transition-transform duration-500 ease-quiet group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            <a
              href={`mailto:${site.inquiryEmail}`}
              className="focus-ring group flex w-fit items-center gap-3 rounded-sm text-text transition-colors duration-500 ease-quiet hover:text-body"
            >
              <Mail size={16} strokeWidth={1.25} />
              {site.inquiryEmail}
              <ArrowUpRight
                size={14}
                strokeWidth={1.25}
                aria-hidden="true"
                className="transition-transform duration-500 ease-quiet group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            <a
              href={site.phoneHref}
              className="focus-ring group flex w-fit items-center gap-3 rounded-sm text-body transition-colors duration-500 ease-quiet hover:text-text"
            >
              <Phone size={16} strokeWidth={1.25} />
              {site.phone}
            </a>
            <p>{site.location}</p>
            <p className="font-mono text-[10px] uppercase tracking-meta text-muted">
              {site.responseTime}
            </p>
          </div>
        </m.div>

        <m.div
          variants={fadeUp}
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {status === 'success' ? (
            <div className="flex min-h-[460px] flex-col justify-center border-y border-white/[0.08]">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-[#050505]">
                <Check size={18} strokeWidth={2.25} />
              </span>
              <h3 className="display-heading mt-6 text-4xl text-text">Opening WhatsApp.</h3>
              <p className="mt-4 max-w-[38ch] text-[15px] leading-[1.75] text-body">
                Your project brief is ready to send on WhatsApp. Prefer email? Send it directly to{' '}
                {site.inquiryEmail}.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex w-fit items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-[13px] font-semibold text-[#050505] transition-opacity duration-200 hover:opacity-90"
                >
                  <MessageCircle size={15} strokeWidth={2} aria-hidden="true" />
                  Open WhatsApp again
                </a>
                <a
                  href={emailHref}
                  className="focus-ring inline-flex w-fit items-center gap-2 rounded-full border border-white/[0.16] px-6 py-3 text-[13px] text-text transition-colors duration-300 hover:border-signal hover:text-signal"
                >
                  <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
                  Send via Email
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="focus-ring w-fit rounded-full border border-white/[0.16] px-6 py-3 text-[13px] text-body transition-colors duration-300 hover:border-white/[0.38] hover:text-text"
                >
                  Edit inquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              onFocus={handleWarmup}
              onPointerEnter={handleWarmup}
              className="space-y-7"
            >
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="company-website">Website</label>
                <input
                  id="company-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                />
              </div>

              <div>
                <label htmlFor="name" className="eyebrow block">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  maxLength={120}
                  autoComplete="name"
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? 'name-error' : undefined}
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    clearFieldError('name');
                  }}
                  placeholder="Your full name"
                  className={inputClass}
                />
                {fieldErrors.name && (
                  <p id="name-error" className="mt-2 text-[12px] text-red-300">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="eyebrow block">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    clearFieldError('email');
                  }}
                  placeholder="you@company.com"
                  className={inputClass}
                />
                {fieldErrors.email && (
                  <p id="email-error" className="mt-2 text-[12px] text-red-300">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div>
                <span className="eyebrow block">Project type</span>
                <div
                  className="mt-4 flex flex-wrap gap-2"
                  role="radiogroup"
                  aria-label="Project type"
                >
                  {projectTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      role="radio"
                      aria-checked={projectType === type}
                      onClick={() => setProjectType(type)}
                      className={`focus-ring rounded-full border px-4 py-2 text-[12px] transition-all duration-500 ease-quiet ${
                        projectType === type
                          ? 'border-text bg-text text-obsidian'
                          : 'border-white/[0.12] text-body hover:border-white/[0.38] hover:text-text'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="budget" className="eyebrow block">
                  Budget range
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={budget}
                  onChange={(event) => setBudget(event.target.value as BudgetRangeOption)}
                  className={`${inputClass} cursor-pointer`}
                >
                  {budgetRanges.map((range) => (
                    <option key={range} value={range} className="bg-elevated text-text">
                      {range}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="details" className="eyebrow block">
                  Project brief
                </label>
                <textarea
                  id="details"
                  name="details"
                  required
                  rows={4}
                  maxLength={5000}
                  aria-invalid={Boolean(fieldErrors.details)}
                  aria-describedby={fieldErrors.details ? 'details-error' : undefined}
                  value={details}
                  onChange={(event) => {
                    setDetails(event.target.value);
                    clearFieldError('details');
                  }}
                  placeholder="What are you building, and what does success look like?"
                  className={`${inputClass} resize-none`}
                />
                {fieldErrors.details && (
                  <p id="details-error" className="mt-2 text-[12px] text-red-300">
                    {fieldErrors.details}
                  </p>
                )}
              </div>

              {status === 'error' && (
                <p role="alert" className="text-[13px] leading-relaxed text-red-300">
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="focus-ring group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-[13px] font-semibold text-[#050505] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(37,211,102,0.35)]"
                >
                  <MessageCircle size={16} strokeWidth={2} aria-hidden="true" />
                  Enquire on WhatsApp
                  <ArrowUpRight
                    size={15}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </button>
                <a
                  href={emailHref}
                  className="focus-ring inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full border border-white/[0.18] bg-transparent px-6 text-[13px] font-medium text-text transition-colors duration-300 hover:border-signal hover:text-signal sm:w-auto"
                >
                  <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                  Send via Email
                </a>
              </div>
            </form>
          )}
        </m.div>
      </div>
    </section>
  );
}

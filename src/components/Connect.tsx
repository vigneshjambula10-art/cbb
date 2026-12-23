import {type FormEvent, type ReactNode, useState} from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  MessageCircle,
} from 'lucide-react';
import {
  BUDGET_OPTIONS,
  NEXT_STEPS,
  SERVICE_OPTIONS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/siteData';
import {SectionKicker} from './SectionKicker';

interface FormValues {
  name: string;
  business: string;
  phone: string;
  email: string;
  website: string;
  service: string;
  budget: string;
  requirements: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  business: '',
  phone: '',
  email: '',
  website: '',
  service: '',
  budget: '',
  requirements: '',
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!values.business.trim()) {
    errors.business = 'Please enter your business name.';
  }
  const digitCount = (values.phone.match(/\d/g) || []).length;
  if (digitCount < 7 || !/^[+\d][\d\s()-]*$/.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.service) {
    errors.service = 'Please select a service.';
  }
  if (!values.budget) {
    errors.budget = 'Please select a budget.';
  }
  if (values.requirements.trim().length < 10) {
    errors.requirements = 'Tell us a little more (at least 10 characters).';
  }

  return errors;
}

function buildEnquiryMessage(values: FormValues): string {
  return [
    '*New enquiry from the ClickBee Media website*',
    '',
    `*Full Name:* ${values.name.trim()}`,
    `*Business Name:* ${values.business.trim()}`,
    `*Phone Number:* ${values.phone.trim()}`,
    `*Email Address:* ${values.email.trim()}`,
    `*Website / Instagram:* ${values.website.trim() || 'Not provided'}`,
    `*Service:* ${values.service}`,
    `*Budget:* ${values.budget}`,
    '',
    '*Requirements:*',
    values.requirements.trim(),
  ].join('\n');
}

function FieldWrapper({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={`connect-${id}`}
        className="flex items-center justify-between font-mono text-xs text-neutral-300"
      >
        <span>{label}</span>
        {optional && <span className="text-neutral-500">Optional</span>}
      </label>
      {children}
      {error && (
        <p
          role="alert"
          id={`connect-${id}-error`}
          className="mt-2 text-xs text-[#FF7B6B]"
        >
          {error}
        </p>
      )}
    </div>
  );
}

function inputClass(hasError?: string): string {
  return `mt-2 block min-h-[44px] w-full rounded-none border-b bg-transparent px-0 py-3 text-base text-white placeholder-neutral-600 transition-colors focus:outline-none ${
    hasError
      ? 'border-[#FF7B6B] focus:border-[#FF7B6B]'
      : 'border-neutral-700 focus:border-[#FFC400]'
  }`;
}

export function Connect() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string>('');
  const [whatsappHref, setWhatsappHref] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const updateField = (key: keyof FormValues, value: string) => {
    setValues((prev) => ({...prev, [key]: value}));
    if (errors[key]) {
      setErrors((prev) => {
        const next = {...prev};
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    const firstInvalid = Object.keys(validationErrors)[0] as
      | keyof FormValues
      | undefined;
    if (firstInvalid) {
      setWhatsappHref('');
      setSubmittedMessage('');
      document.getElementById(`connect-${firstInvalid}`)?.focus();
      return;
    }

    const msg = buildEnquiryMessage(values);
    setSubmittedMessage(msg);
    setWhatsappHref(buildWhatsAppUrl(msg));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="connect"
      className="relative scroll-mt-[64px] bg-[#141414] py-16 sm:scroll-mt-[72px] sm:py-28 lg:py-40"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
        <SectionKicker index="04">Connect Now</SectionKicker>

        <h2 className="display h-section reveal max-w-4xl">
          Let&rsquo;s talk about your{' '}
          <span className="block text-[#FFC400]">next big move.</span>
        </h2>

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          {/* Left column direct contact */}
          <div className="lg:col-span-4">
            <p className="reveal text-xl font-medium leading-snug text-white sm:text-2xl">
              Tell us a little about your business. We&rsquo;ll take it from
              there.
            </p>

            <div className="reveal mt-12">
              <p className="font-mono text-xs text-neutral-500">
                Prefer to message directly?
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline mt-4 inline-flex items-center gap-3 text-xl font-semibold tabular-nums text-white"
              >
                <MessageCircle size={20} className="text-[#FFC400]" />
                {WHATSAPP_DISPLAY}
              </a>
            </div>
          </div>

          {/* Right column validated form */}
          <div className="reveal lg:col-span-7 lg:col-start-6">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="border border-neutral-800 bg-[#080808] p-5 sm:p-10 lg:p-14"
            >
              <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2 sm:gap-y-9">
                <FieldWrapper id="name" label="Full Name" error={errors.name}>
                  <input
                    id="connect-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'connect-name-error' : undefined}
                    onChange={(e) => updateField('name', e.target.value)}
                    className={inputClass(errors.name)}
                  />
                </FieldWrapper>

                <FieldWrapper
                  id="business"
                  label="Business Name"
                  error={errors.business}
                >
                  <input
                    id="connect-business"
                    type="text"
                    autoComplete="organization"
                    placeholder="Your business"
                    value={values.business}
                    aria-invalid={Boolean(errors.business)}
                    aria-describedby={
                      errors.business ? 'connect-business-error' : undefined
                    }
                    onChange={(e) => updateField('business', e.target.value)}
                    className={inputClass(errors.business)}
                  />
                </FieldWrapper>

                <FieldWrapper
                  id="phone"
                  label="Phone Number"
                  error={errors.phone}
                >
                  <input
                    id="connect-phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+91 00000 00000"
                    value={values.phone}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? 'connect-phone-error' : undefined
                    }
                    onChange={(e) => updateField('phone', e.target.value)}
                    className={inputClass(errors.phone)}
                  />
                </FieldWrapper>

                <FieldWrapper
                  id="email"
                  label="Email Address"
                  error={errors.email}
                >
                  <input
                    id="connect-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@business.com"
                    value={values.email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'connect-email-error' : undefined
                    }
                    onChange={(e) => updateField('email', e.target.value)}
                    className={inputClass(errors.email)}
                  />
                </FieldWrapper>

                <div className="sm:col-span-2">
                  <FieldWrapper
                    id="website"
                    label="Your Website / Instagram URL"
                    optional
                  >
                    <input
                      id="connect-website"
                      type="text"
                      autoComplete="url"
                      placeholder="yourbusiness.com or @yourhandle"
                      value={values.website}
                      onChange={(e) => updateField('website', e.target.value)}
                      className={inputClass()}
                    />
                  </FieldWrapper>
                </div>

                <FieldWrapper
                  id="service"
                  label="Select Your Service"
                  error={errors.service}
                >
                  <select
                    id="connect-service"
                    value={values.service}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={
                      errors.service ? 'connect-service-error' : undefined
                    }
                    onChange={(e) => updateField('service', e.target.value)}
                    className={`${inputClass(errors.service)} bg-[#080808]`}
                  >
                    <option value="" className="bg-[#080808] text-neutral-500">
                      Choose a service
                    </option>
                    {SERVICE_OPTIONS.map((opt) => (
                      <option
                        key={opt}
                        value={opt}
                        className="bg-[#080808] text-white"
                      >
                        {opt}
                      </option>
                    ))}
                  </select>
                </FieldWrapper>

                <FieldWrapper
                  id="budget"
                  label="Select Your Budget"
                  error={errors.budget}
                >
                  <select
                    id="connect-budget"
                    value={values.budget}
                    aria-invalid={Boolean(errors.budget)}
                    aria-describedby={
                      errors.budget ? 'connect-budget-error' : undefined
                    }
                    onChange={(e) => updateField('budget', e.target.value)}
                    className={`${inputClass(errors.budget)} bg-[#080808]`}
                  >
                    <option value="" className="bg-[#080808] text-neutral-500">
                      Choose a budget
                    </option>
                    {BUDGET_OPTIONS.map((opt) => (
                      <option
                        key={opt}
                        value={opt}
                        className="bg-[#080808] text-white"
                      >
                        {opt}
                      </option>
                    ))}
                  </select>
                </FieldWrapper>

                <div className="sm:col-span-2">
                  <FieldWrapper
                    id="requirements"
                    label="Tell Us About Your Requirements"
                    error={errors.requirements}
                  >
                    <textarea
                      id="connect-requirements"
                      rows={4}
                      placeholder="What do you want to achieve?"
                      value={values.requirements}
                      aria-invalid={Boolean(errors.requirements)}
                      aria-describedby={
                        errors.requirements
                          ? 'connect-requirements-error'
                          : undefined
                      }
                      onChange={(e) =>
                        updateField('requirements', e.target.value)
                      }
                      className={`${inputClass(errors.requirements)} resize-none`}
                    />
                  </FieldWrapper>
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
                <button
                  type="submit"
                  className="btn btn-primary min-h-[48px] w-full !px-6 !py-4 text-sm sm:w-auto sm:!px-9"
                >
                  <span>Prepare WhatsApp Enquiry</span>
                  <ArrowRight size={18} strokeWidth={2.2} />
                </button>
                <p className="max-w-xs text-xs leading-relaxed text-neutral-500">
                  Generates a pre-filled WhatsApp message. Nothing is sent until
                  you press Send.
                </p>
              </div>

              {whatsappHref && (
                <div
                  role="status"
                  className="mt-8 border border-[#FFC400]/50 bg-[#141414] p-6"
                >
                  <p className="font-semibold text-white">
                    Your enquiry is ready to send on WhatsApp.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                    Open WhatsApp below to review your details and press{' '}
                    <span className="text-white">Send</span> to reach ClickBee
                    Media.
                  </p>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary min-h-[46px] w-full !px-6 !py-3 sm:w-auto"
                    >
                      <span>Open WhatsApp</span>
                      <ArrowUpRight size={16} strokeWidth={2.2} />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="btn btn-ghost min-h-[46px] w-full !px-5 !py-3 sm:w-auto"
                    >
                      {copied ? (
                        <>
                          <Check size={16} />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={16} />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* What happens next horizontal flow */}
        <div className="mt-24 lg:mt-32">
          <h3 className="display reveal text-4xl text-[#FFC400] sm:text-5xl lg:text-6xl">
            What happens next
          </h3>

          <ol className="-mx-4 mt-8 flex snap-x snap-mandatory items-stretch gap-3 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:mt-10 sm:px-6 lg:mx-0 lg:mt-14 lg:snap-none lg:gap-4 lg:px-0">
            {NEXT_STEPS.map((step, idx) => (
              <li
                key={step.title}
                className="flex shrink-0 snap-start items-center gap-3 lg:min-w-0 lg:flex-1 lg:gap-4"
              >
                {idx > 0 && (
                  <ArrowRight
                    aria-hidden="true"
                    size={20}
                    strokeWidth={1.8}
                    className="shrink-0 text-[#FFC400]"
                  />
                )}
                <div className="water group flex min-h-[168px] w-[184px] flex-1 flex-col items-center justify-center rounded-xl border border-[#FFC400] px-5 py-7 text-center lg:w-auto">
                  <span className="fill-text font-mono text-[11px] tabular-nums tracking-[0.2em] text-neutral-400">
                    0{idx + 1}.
                  </span>
                  <span className="fill-text display mt-3 text-xl leading-tight text-[#FFC400]">
                    {step.title}
                  </span>
                  <span className="fill-text mt-3 text-sm font-light leading-relaxed text-neutral-200">
                    {step.text}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

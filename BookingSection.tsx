import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Reveal } from './Reveal';

interface BookingSectionProps {
  preselectedTreatment?: string;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  treatment: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  treatment?: string;
  preferredDate?: string;
  preferredTime?: string;
}

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'success'; message: string; whatsappUrl: string }
  | { type: 'error'; message: string };

const buildAppointmentMessage = (data: FormState): string => {
  const lines = [
    'Hello DENTESS Dental Studio, I would like to request an appointment:',
    '',
    `• Full Name: ${data.fullName.trim()}`,
    `• Phone Number: ${data.phone.trim()}`,
    `• Email Address: ${data.email.trim()}`,
    `• Treatment: ${data.treatment}`,
    `• Preferred Date: ${data.preferredDate}`,
    `• Preferred Time: ${data.preferredTime}`,
  ];

  if (data.message.trim()) {
    lines.push(`• Additional Message: ${data.message.trim()}`);
  }

  return lines.join('\n');
};

const createWhatsAppUrl = (whatsappNumber: string, text: string): string => {
  const cleanNum = whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNum}?text=${encodeURIComponent(text)}`;
};

export const BookingSection: React.FC<BookingSectionProps> = ({
  preselectedTreatment,
}) => {
  const { booking, contact } = siteConfig;

  const todayIso = useMemo(() => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }, []);

  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    treatment: preselectedTreatment || booking.treatmentOptions[0],
    preferredDate: '',
    preferredTime: booking.timeOptions[0],
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });

  useEffect(() => {
    if (
      preselectedTreatment &&
      booking.treatmentOptions.includes(preselectedTreatment)
    ) {
      setForm((prev) => ({ ...prev, treatment: preselectedTreatment }));
    }
  }, [preselectedTreatment, booking.treatmentOptions]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const cleanedPhone = form.phone.replace(/[\s\-().+]/g, '');
    if (!form.phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (!/^\d{7,15}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Please enter a valid phone number (7–15 digits).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!form.treatment) {
      nextErrors.treatment = 'Please select a treatment.';
    }

    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please choose a preferred date.';
    } else if (form.preferredDate < todayIso) {
      nextErrors.preferredDate = 'Please select today or a future date.';
    }

    if (!form.preferredTime) {
      nextErrors.preferredTime = 'Please choose a preferred time window.';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    const cleanNumber = contact.whatsappNumber.replace(/\D/g, '');
    if (!cleanNumber) {
      setStatus({
        type: 'error',
        message:
          'Clinic WhatsApp number is not configured. Please update contact.whatsappNumber.',
      });
      return;
    }

    setErrors({});

    const formattedMessage = buildAppointmentMessage(form);
    const whatsappUrl = createWhatsAppUrl(cleanNumber, formattedMessage);

    // Open WhatsApp via a synchronous anchor click inside the user submit gesture
    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    setStatus({
      type: 'success',
      whatsappUrl,
      message:
        'Your appointment details are ready in WhatsApp. If WhatsApp did not open automatically, click the button below to launch your chat.',
    });
  };

  const whatsappHref = useMemo(() => {
    const hasDetails =
      form.fullName.trim() ||
      form.phone.trim() ||
      form.email.trim() ||
      form.preferredDate ||
      form.message.trim();

    if (hasDetails) {
      return createWhatsAppUrl(
        contact.whatsappNumber,
        buildAppointmentMessage(form)
      );
    }

    return createWhatsAppUrl(
      contact.whatsappNumber,
      contact.whatsappDefaultText
    );
  }, [contact.whatsappNumber, contact.whatsappDefaultText, form]);

  const inputBaseClass =
    'w-full rounded-[14px] bg-[#FFFFFF] border px-4 py-3 text-[15px] text-[#202927] placeholder:text-[#202927]/45 transition-colors focus:outline-none focus:ring-2 focus:ring-[#063C3B]/30';

  return (
    <section
      id="contact"
      className="bg-[#063C3B] py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-[1320px] mx-auto">
        <Reveal>
          <div className="rounded-[24px] bg-[#F5F0E7] border border-[rgba(255,255,255,0.22)] p-6 sm:p-10 lg:p-14 shadow-[0_28px_70px_rgba(3,45,45,0.26)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Heading, Studio Info & WhatsApp CTA */}
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-[#063C3B]/70 mb-3">
                    BOOK A VISIT
                  </p>
                  <h2 className="font-serif type-section font-normal text-[#063C3B] headline-balance mb-4">
                    {booking.heading}
                  </h2>
                  <p className="text-[16px] leading-[1.65] text-[#202927]/80 max-w-[42ch]">
                    {booking.description}
                  </p>
                </div>

                {/* WhatsApp Direct Appointment CTA */}
                <div className="rounded-[18px] bg-[#EAE3D8] border border-[#063C3B]/12 p-5 sm:p-6">
                  <div className="text-[13px] font-medium uppercase tracking-[0.14em] text-[#063C3B]/75 mb-1.5">
                    Direct Messaging
                  </div>
                  <p className="text-[14.5px] leading-[1.55] text-[#202927]/80 mb-4">
                    Prefer to arrange your visit over chat? Connect with our reception desk on WhatsApp.
                  </p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#063C3B] text-[#F5F0E7] hover:bg-[#032D2D] px-5 py-2.5 text-[14px] font-medium whitespace-nowrap transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>

                {/* Editable Studio Contact Details */}
                <div className="space-y-3.5 pt-2 border-t border-[#063C3B]/12 text-[14.5px] text-[#202927]/85">
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#063C3B] mt-1 shrink-0" strokeWidth={1.6} />
                    <span>{contact.phone}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#063C3B] mt-1 shrink-0" strokeWidth={1.6} />
                    <span>{contact.email}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#063C3B] mt-1 shrink-0" strokeWidth={1.6} />
                    <span>{contact.address}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#063C3B] mt-1 shrink-0" strokeWidth={1.6} />
                    <span>{contact.hours}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Appointment Request Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-full-name"
                        className="block text-[13px] font-medium text-[#063C3B] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-full-name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your full name"
                        value={form.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        className={`${inputBaseClass} ${
                          errors.fullName ? 'border-red-700' : 'border-[#063C3B]/18'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-[12.5px] text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-[13px] font-medium text-[#063C3B] mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="+1 (555) 000-0000"
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        className={`${inputBaseClass} ${
                          errors.phone ? 'border-red-700' : 'border-[#063C3B]/18'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-[12.5px] text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-[13px] font-medium text-[#063C3B] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        className={`${inputBaseClass} ${
                          errors.email ? 'border-red-700' : 'border-[#063C3B]/18'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-[12.5px] text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-treatment"
                        className="block text-[13px] font-medium text-[#063C3B] mb-1.5"
                      >
                        Select Treatment *
                      </label>
                      <select
                        id="booking-treatment"
                        required
                        value={form.treatment}
                        onChange={(e) => handleChange('treatment', e.target.value)}
                        className={`${inputBaseClass} ${
                          errors.treatment ? 'border-red-700' : 'border-[#063C3B]/18'
                        }`}
                      >
                        {booking.treatmentOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.treatment && (
                        <p className="mt-1.5 text-[12.5px] text-red-700">
                          {errors.treatment}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-[13px] font-medium text-[#063C3B] mb-1.5"
                      >
                        Preferred Date *
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        min={todayIso}
                        value={form.preferredDate}
                        onChange={(e) => handleChange('preferredDate', e.target.value)}
                        className={`${inputBaseClass} tabular-nums ${
                          errors.preferredDate ? 'border-red-700' : 'border-[#063C3B]/18'
                        }`}
                      />
                      {errors.preferredDate && (
                        <p className="mt-1.5 text-[12.5px] text-red-700">
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-time"
                        className="block text-[13px] font-medium text-[#063C3B] mb-1.5"
                      >
                        Preferred Time *
                      </label>
                      <select
                        id="booking-time"
                        required
                        value={form.preferredTime}
                        onChange={(e) => handleChange('preferredTime', e.target.value)}
                        className={`${inputBaseClass} ${
                          errors.preferredTime ? 'border-red-700' : 'border-[#063C3B]/18'
                        }`}
                      >
                        {booking.timeOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.preferredTime && (
                        <p className="mt-1.5 text-[12.5px] text-red-700">
                          {errors.preferredTime}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-[13px] font-medium text-[#063C3B] mb-1.5"
                    >
                      Additional Message
                    </label>
                    <textarea
                      id="booking-message"
                      rows={3}
                      placeholder="Share any questions, comfort preferences, or notes for our team..."
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      className={`${inputBaseClass} border-[#063C3B]/18 resize-y`}
                    />
                  </div>

                  {/* Status Feedback Banner (Color + Icon + Text) */}
                  {status.type === 'success' && (
                    <div
                      role="status"
                      className="rounded-[14px] bg-[#063C3B]/10 border border-[#063C3B]/25 p-4 flex items-start gap-3 text-[#063C3B] text-[14px]"
                    >
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                      <div className="space-y-2.5">
                        <div>
                          <div className="font-medium">Ready to Send via WhatsApp</div>
                          <p className="mt-0.5 text-[#202927]/85">{status.message}</p>
                        </div>
                        <a
                          href={status.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#063C3B] text-[#F5F0E7] hover:bg-[#032D2D] px-4 py-2 text-[13px] font-medium transition-colors"
                        >
                          <span>Open WhatsApp Chat</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  )}

                  {status.type === 'error' && (
                    <div
                      role="alert"
                      className="rounded-[14px] bg-red-50 border border-red-200 p-4 flex items-start gap-3 text-red-800 text-[14px]"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium">Attention Needed</div>
                        <p className="mt-0.5">{status.message}</p>
                      </div>
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#063C3B] text-[#F5F0E7] hover:bg-[#032D2D] px-7 py-3.5 text-[14.5px] font-medium whitespace-nowrap transition-all duration-200 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#063C3B]"
                    >
                      <span>Request an Appointment</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        strokeWidth={1.75}
                      />
                    </button>

                    <span className="text-[12.5px] text-[#202927]/60">
                      Opens WhatsApp with your pre-filled appointment details.
                    </span>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

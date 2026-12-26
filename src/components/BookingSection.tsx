import { useEffect, useState, type FormEvent } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {
  SALON_INFO,
  SALON_SERVICES,
  SERVICE_CATEGORIES,
  TIME_SLOTS,
  type ServiceCategoryId,
} from '../data/salonData';
import {
  buildWhatsAppBookingUrl,
  formatReadableDate,
  getServicesByCategory,
  getTodayIsoDate,
  validateBooking,
  type BookingFormValues,
} from '../utils/salonLogic';

interface BookingSectionProps {
  preselectedCategory?: ServiceCategoryId;
  preselectedService?: string;
  preselectNonce: number;
}

export function BookingSection({
  preselectedCategory,
  preselectedService,
  preselectNonce,
}: BookingSectionProps) {
  const todayIso = getTodayIsoDate();

  const [values, setValues] = useState<BookingFormValues>({
    fullName: '',
    phone: '',
    category: 'hair',
    service: getServicesByCategory(SALON_SERVICES, 'hair')[0]?.name ?? '',
    date: todayIso,
    timeSlot: '11:00 AM',
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedBooking, setConfirmedBooking] = useState<BookingFormValues | null>(null);

  useEffect(() => {
    if (!preselectedCategory || !preselectedService) return;
    setValues((prev) => ({
      ...prev,
      category: preselectedCategory,
      service: preselectedService,
    }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next.service;
      return next;
    });
  }, [preselectedCategory, preselectedService, preselectNonce]);

  useEffect(() => {
    if (!confirmedBooking) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setConfirmedBooking(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmedBooking]);

  const servicesInCategory = getServicesByCategory(SALON_SERVICES, values.category);

  const handleCategoryChange = (nextCategory: ServiceCategoryId) => {
    const firstService = getServicesByCategory(SALON_SERVICES, nextCategory)[0]?.name ?? '';
    setValues((prev) => ({
      ...prev,
      category: nextCategory,
      service: firstService,
    }));
    setErrors((prev) => ({ ...prev, service: '' }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateBooking(values, todayIso);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setConfirmedBooking({ ...values });
  };

  const handleResetAfterBooking = () => {
    setConfirmedBooking(null);
    setValues({
      fullName: '',
      phone: '',
      category: 'hair',
      service: getServicesByCategory(SALON_SERVICES, 'hair')[0]?.name ?? '',
      date: todayIso,
      timeSlot: '11:00 AM',
      notes: '',
    });
  };

  const confirmedCategoryLabel = confirmedBooking
    ? SERVICE_CATEGORIES.find((c) => c.id === confirmedBooking.category)?.label ??
      confirmedBooking.category
    : '';

  const whatsAppUrl = confirmedBooking
    ? buildWhatsAppBookingUrl(
        confirmedBooking,
        SALON_INFO.whatsappDigits,
        confirmedCategoryLabel
      )
    : '#';

  return (
    <section id="booking" className="bg-[#FAF9F6] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Editorial Left Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#4A5D4E]">
              Online Reservations
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-tight tracking-tight text-[#1A1A1A] [text-wrap:balance]">
              Reserve Your Chair at Heaven
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#2C2A27]/80 sm:text-base">
              Choose your preferred treatment, date, and hour below. Submit the form to
              preview your booking summary and confirm directly with our Amritsar desk on
              WhatsApp in one tap.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#1A1A1A]/12 pt-7">
              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#A6823D]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#1A1A1A]">Opening Hours</p>
                  <p className="mt-0.5 text-sm text-[#2C2A27]/75 tabular-nums">
                    {SALON_INFO.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#A6823D]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#1A1A1A]">Direct Booking Desk</p>
                  <a
                    href={SALON_INFO.phoneHref}
                    className="mt-0.5 inline-block text-sm text-[#2C2A27]/80 underline decoration-[#C5A059]/60 underline-offset-4 hover:text-[#1A1A1A] tabular-nums"
                  >
                    {SALON_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#A6823D]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#1A1A1A]">Same-Day Availability</p>
                  <p className="mt-0.5 text-sm text-[#2C2A27]/75">
                    Walk-ins are welcome. Bridal makeup and Nanoplastia sessions are best
                    booked 24 hours ahead.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-sm bg-white p-6 border border-[#1A1A1A]/10 shadow-sm sm:p-9"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-semibold tracking-wide text-[#1A1A1A]"
                  >
                    Full Name <span className="text-[#A6823D]">*</span>
                  </label>
                  <input
                    id="booking-name"
                    name="fullName"
                    type="text"
                    required
                    value={values.fullName}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, fullName: e.target.value }));
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                    }}
                    placeholder="e.g. Simran Kaur"
                    aria-invalid={Boolean(errors.fullName)}
                    className="mt-2 min-h-[44px] w-full rounded-sm border border-[#1A1A1A]/18 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#2C2A27]/40 transition-colors focus:border-[#C5A059] focus:bg-white focus:outline-none"
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#9B2C2C]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold tracking-wide text-[#1A1A1A]"
                  >
                    Phone Number <span className="text-[#A6823D]">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    required
                    value={values.phone}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, phone: e.target.value }));
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                    }}
                    placeholder="e.g. 98765 43210"
                    aria-invalid={Boolean(errors.phone)}
                    className="mt-2 min-h-[44px] w-full rounded-sm border border-[#1A1A1A]/18 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1A1A1A] tabular-nums placeholder:text-[#2C2A27]/40 transition-colors focus:border-[#C5A059] focus:bg-white focus:outline-none"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#9B2C2C]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Service Category */}
                <div>
                  <label
                    htmlFor="booking-category"
                    className="block text-xs font-semibold tracking-wide text-[#1A1A1A]"
                  >
                    Service Category <span className="text-[#A6823D]">*</span>
                  </label>
                  <select
                    id="booking-category"
                    name="category"
                    value={values.category}
                    onChange={(e) =>
                      handleCategoryChange(e.target.value as ServiceCategoryId)
                    }
                    className="mt-2 min-h-[44px] w-full rounded-sm border border-[#1A1A1A]/18 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1A1A1A] transition-colors focus:border-[#C5A059] focus:bg-white focus:outline-none"
                  >
                    {SERVICE_CATEGORIES.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Specific Service */}
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-xs font-semibold tracking-wide text-[#1A1A1A]"
                  >
                    Specific Service <span className="text-[#A6823D]">*</span>
                  </label>
                  <select
                    id="booking-service"
                    name="service"
                    value={values.service}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, service: e.target.value }));
                      if (errors.service) setErrors((prev) => ({ ...prev, service: '' }));
                    }}
                    aria-invalid={Boolean(errors.service)}
                    className="mt-2 min-h-[44px] w-full rounded-sm border border-[#1A1A1A]/18 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1A1A1A] transition-colors focus:border-[#C5A059] focus:bg-white focus:outline-none"
                  >
                    {servicesInCategory.map((item) => (
                      <option key={item.id} value={item.name}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#9B2C2C]">
                      {errors.service}
                    </p>
                  )}
                </div>

                {/* Preferred Date */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-date"
                    className="block text-xs font-semibold tracking-wide text-[#1A1A1A]"
                  >
                    Preferred Date <span className="text-[#A6823D]">*</span>
                  </label>
                  <input
                    id="booking-date"
                    name="date"
                    type="date"
                    required
                    min={todayIso}
                    value={values.date}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, date: e.target.value }));
                      if (errors.date) setErrors((prev) => ({ ...prev, date: '' }));
                    }}
                    aria-invalid={Boolean(errors.date)}
                    className="mt-2 min-h-[44px] w-full rounded-sm border border-[#1A1A1A]/18 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1A1A1A] tabular-nums transition-colors focus:border-[#C5A059] focus:bg-white focus:outline-none"
                  />
                  {errors.date && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#9B2C2C]">
                      {errors.date}
                    </p>
                  )}
                </div>

                {/* Preferred Time Slot */}
                <div className="sm:col-span-2">
                  <p
                    id="booking-time-label"
                    className="block text-xs font-semibold tracking-wide text-[#1A1A1A]"
                  >
                    Preferred Time Slot <span className="text-[#A6823D]">*</span>
                  </p>
                  <div
                    role="group"
                    aria-labelledby="booking-time-label"
                    className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6"
                  >
                    {TIME_SLOTS.map((slot) => {
                      const isSelected = values.timeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => {
                            setValues((prev) => ({ ...prev, timeSlot: slot }));
                            if (errors.timeSlot) {
                              setErrors((prev) => ({ ...prev, timeSlot: '' }));
                            }
                          }}
                          className={`min-h-[40px] rounded-sm border px-2 py-2 text-xs font-medium tabular-nums whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] ${
                            isSelected
                              ? 'border-[#1A1A1A] bg-[#1A1A1A] text-[#FAF9F6]'
                              : 'border-[#1A1A1A]/15 bg-[#FAF9F6] text-[#2C2A27] hover:border-[#C5A059] hover:text-[#1A1A1A]'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                  {errors.timeSlot && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#9B2C2C]">
                      {errors.timeSlot}
                    </p>
                  )}
                </div>

                {/* Optional Notes */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-semibold tracking-wide text-[#1A1A1A]"
                  >
                    Notes or Requests{' '}
                    <span className="font-normal text-[#2C2A27]/55">(Optional)</span>
                  </label>
                  <textarea
                    id="booking-notes"
                    name="notes"
                    rows={3}
                    value={values.notes}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, notes: e.target.value }))
                    }
                    placeholder="Share nail shade preferences, hair length, or bridal event timing..."
                    className="mt-2 w-full rounded-sm border border-[#1A1A1A]/18 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#2C2A27]/40 transition-colors focus:border-[#C5A059] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#2C2A27]/60">
                  No prepayment required online. Confirm your slot via WhatsApp.
                </p>
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-sm bg-[#1A1A1A] px-7 py-3 text-sm font-semibold text-[#FAF9F6] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#C5A059] hover:text-[#1A1A1A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
                >
                  Request Appointment
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Booking Confirmation Modal */}
      {confirmedBooking && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-confirmation-title"
          onClick={() => setConfirmedBooking(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A1A]/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-sm bg-white p-7 shadow-2xl border border-[#C5A059]/40 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setConfirmedBooking(null)}
              aria-label="Close booking confirmation"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#2C2A27]/70 hover:bg-[#FAF9F6] hover:text-[#1A1A1A] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 text-[#4A5D4E]">
              <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.18em] uppercase">
                Appointment Summary Ready
              </span>
            </div>

            <h3
              id="booking-confirmation-title"
              className="mt-3 font-serif text-2xl font-medium text-[#1A1A1A]"
            >
              We look forward to welcoming you, {confirmedBooking.fullName.trim()}
            </h3>
            <p className="mt-2 text-sm text-[#2C2A27]/75">
              Tap below to send your appointment details directly to our salon desk on
              WhatsApp for instant slot confirmation.
            </p>

            <dl className="mt-6 divide-y divide-[#1A1A1A]/8 border-y border-[#1A1A1A]/10 text-sm">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#2C2A27]/65">Service</dt>
                <dd className="text-right font-medium text-[#1A1A1A]">
                  {confirmedBooking.service}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#2C2A27]/65">Category</dt>
                <dd className="text-right font-medium text-[#1A1A1A]">
                  {confirmedCategoryLabel}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#2C2A27]/65">Date &amp; Time</dt>
                <dd className="text-right font-medium text-[#1A1A1A] tabular-nums">
                  {formatReadableDate(confirmedBooking.date)} · {confirmedBooking.timeSlot}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#2C2A27]/65">Phone</dt>
                <dd className="text-right font-medium text-[#1A1A1A] tabular-nums">
                  {confirmedBooking.phone}
                </dd>
              </div>
              {confirmedBooking.notes.trim() && (
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#2C2A27]/65">Notes</dt>
                  <dd className="text-right text-[#1A1A1A] max-w-[65%]">
                    {confirmedBooking.notes.trim()}
                  </dd>
                </div>
              )}
            </dl>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#4A5D4E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3b4b3e]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Confirm via WhatsApp
              </a>
              <button
                type="button"
                onClick={handleResetAfterBooking}
                className="inline-flex min-h-[46px] items-center justify-center rounded-sm border border-[#1A1A1A]/20 px-5 py-3 text-sm font-medium text-[#1A1A1A] transition-colors hover:bg-[#FAF9F6] cursor-pointer"
              >
                Book Another
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

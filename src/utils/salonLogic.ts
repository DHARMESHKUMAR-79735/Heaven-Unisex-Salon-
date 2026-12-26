import type {
  GalleryCategoryId,
  GalleryItem,
  SalonReview,
  SalonService,
  ServiceCategoryId,
} from '../data/salonData';

export interface BookingFormValues {
  fullName: string;
  phone: string;
  category: ServiceCategoryId;
  service: string;
  date: string;
  timeSlot: string;
  notes: string;
}

export interface ReviewFormValues {
  name: string;
  rating: number;
  service: string;
  text: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function getServicesByCategory(
  services: SalonService[],
  category: ServiceCategoryId
): SalonService[] {
  return services.filter((item) => item.category === category);
}

export function filterGallery(
  items: GalleryItem[],
  category: GalleryCategoryId
): GalleryItem[] {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function validateBooking(
  values: BookingFormValues,
  todayIso?: string
): ValidationResult {
  const errors: Record<string, string> = {};
  const trimmedName = values.fullName.trim();
  const digitsOnly = values.phone.replace(/\D/g, '');

  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (digitsOnly.length < 10 || digitsOnly.length > 13) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }

  if (!values.service.trim()) {
    errors.service = 'Please select a service.';
  }

  if (!values.date.trim()) {
    errors.date = 'Please choose your preferred date.';
  } else if (todayIso && values.date < todayIso) {
    errors.date = 'Please select today or an upcoming date.';
  }

  if (!values.timeSlot.trim()) {
    errors.timeSlot = 'Please pick a preferred time slot.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return isoDate;
  }
  const [year, month, day] = isoDate.split('-').map(Number);
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function buildWhatsAppBookingUrl(
  values: BookingFormValues,
  whatsappDigits: string,
  categoryLabel: string
): string {
  const readableDate = formatReadableDate(values.date);
  const lines = [
    'Hello Heaven Unisex Salon,',
    'I would like to confirm an appointment:',
    `Name: ${values.fullName.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Category: ${categoryLabel}`,
    `Service: ${values.service.trim()}`,
    `Preferred Date: ${readableDate}`,
    `Preferred Time: ${values.timeSlot.trim()}`,
  ];

  if (values.notes.trim()) {
    lines.push(`Notes: ${values.notes.trim()}`);
  }

  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWhatsAppChatUrl(whatsappDigits: string, message?: string): string {
  const defaultMsg =
    message ?? 'Hello Heaven Unisex Salon, I would like to inquire about services and availability.';
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(defaultMsg)}`;
}

export function validateReview(values: ReviewFormValues): ValidationResult {
  const errors: Record<string, string> = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (!Number.isInteger(values.rating) || values.rating < 1 || values.rating > 5) {
    errors.rating = 'Please select a rating between 1 and 5 stars.';
  }

  if (values.text.trim().length < 10) {
    errors.text = 'Please share a few words about your visit (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function computeOverallRating(
  reviews: SalonReview[],
  baseRating: number,
  baseCount: number
): { average: number; totalCount: number } {
  const userReviews = reviews.filter((r) => r.isUserSubmitted);
  const extraCount = userReviews.length;

  if (extraCount === 0) {
    return {
      average: Number(baseRating.toFixed(1)),
      totalCount: baseCount,
    };
  }

  const baseSum = baseRating * baseCount;
  const extraSum = userReviews.reduce((acc, r) => acc + r.rating, 0);
  const totalCount = baseCount + extraCount;
  const average = Math.min(5, Math.max(1, (baseSum + extraSum) / totalCount));

  return {
    average: Number(average.toFixed(1)),
    totalCount,
  };
}

export function parseStoredReviews(raw: string | null): SalonReview[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is SalonReview => {
      if (typeof item !== 'object' || item === null) return false;
      const r = item as Record<string, unknown>;
      return (
        typeof r.id === 'string' &&
        typeof r.name === 'string' &&
        typeof r.rating === 'number' &&
        r.rating >= 1 &&
        r.rating <= 5 &&
        typeof r.text === 'string' &&
        typeof r.dateLabel === 'string'
      );
    });
  } catch {
    return [];
  }
}

export function mergeReviews(
  storedUserReviews: SalonReview[],
  defaultReviews: SalonReview[]
): SalonReview[] {
  const normalized = storedUserReviews.map((r) => ({ ...r, isUserSubmitted: true }));
  return [...normalized, ...defaultReviews];
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FEATURED_REVIEWS,
  GALLERY_ITEMS,
  SALON_SERVICES,
  type SalonReview,
} from '../data/salonData';
import {
  buildWhatsAppBookingUrl,
  computeOverallRating,
  filterGallery,
  getServicesByCategory,
  mergeReviews,
  parseStoredReviews,
  validateBooking,
  validateReview,
} from './salonLogic';

test('getServicesByCategory returns matching services only', () => {
  const nails = getServicesByCategory(SALON_SERVICES, 'nails');
  assert.ok(nails.length >= 5);
  assert.ok(nails.every((s) => s.category === 'nails'));
  assert.ok(nails.some((s) => s.name === 'Chrome Nails'));
});

test('filterGallery returns all items for all and filters specifically', () => {
  assert.equal(filterGallery(GALLERY_ITEMS, 'all').length, GALLERY_ITEMS.length);
  const products = filterGallery(GALLERY_ITEMS, 'products');
  assert.equal(products.length, 1);
  assert.equal(products[0].id, 'product-bar');
  const interior = filterGallery(GALLERY_ITEMS, 'interior');
  assert.equal(interior.length, 2);
});

test('validateBooking rejects invalid fields and accepts valid details', () => {
  const bad = validateBooking(
    {
      fullName: 'A',
      phone: '12345',
      category: 'hair',
      service: '',
      date: '2026-01-01',
      timeSlot: '',
      notes: '',
    },
    '2026-12-26'
  );
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.fullName);
  assert.ok(bad.errors.phone);
  assert.ok(bad.errors.service);
  assert.ok(bad.errors.date);
  assert.ok(bad.errors.timeSlot);

  const good = validateBooking(
    {
      fullName: 'Simran Kaur',
      phone: '+91 98765 43210',
      category: 'nails',
      service: 'Chrome Nails',
      date: '2026-12-28',
      timeSlot: '04:00 PM',
      notes: 'Prefer blue chrome shade',
    },
    '2026-12-26'
  );
  assert.equal(good.valid, true);
  assert.equal(Object.keys(good.errors).length, 0);
});

test('buildWhatsAppBookingUrl includes encoded appointment details', () => {
  const url = buildWhatsAppBookingUrl(
    {
      fullName: 'Simran Kaur',
      phone: '9876543210',
      category: 'nails',
      service: 'Chrome Nails',
      date: '2026-12-28',
      timeSlot: '04:00 PM',
      notes: 'Blue floral accent',
    },
    '919530628919',
    'Nail Studio'
  );
  assert.ok(url.startsWith('https://wa.me/919530628919?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Simran Kaur'));
  assert.ok(decoded.includes('Chrome Nails'));
  assert.ok(decoded.includes('04:00 PM'));
  assert.ok(decoded.includes('Nail Studio'));
  assert.ok(decoded.includes('Blue floral accent'));
});

test('validateReview enforces name, star range, and minimum review text', () => {
  const invalid = validateReview({
    name: '',
    rating: 0,
    service: '',
    text: 'Short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.rating);
  assert.ok(invalid.errors.text);

  const valid = validateReview({
    name: 'Kiran Gill',
    rating: 5,
    service: 'Hair Spa',
    text: 'Relaxing hair spa session and genuinely warm staff throughout.',
  });
  assert.equal(valid.valid, true);
});

test('computeOverallRating updates count and keeps weighted average accurate', () => {
  const base = computeOverallRating(FEATURED_REVIEWS, 4.7, 179);
  assert.equal(base.average, 4.7);
  assert.equal(base.totalCount, 179);

  const userReview: SalonReview = {
    id: 'user-1',
    name: 'Kiran Gill',
    rating: 5,
    service: 'Hair Spa',
    text: 'Loved the service and calm ambience.',
    dateLabel: 'Just now',
    isUserSubmitted: true,
  };
  const updated = computeOverallRating([userReview, ...FEATURED_REVIEWS], 4.7, 179);
  assert.equal(updated.totalCount, 180);
  assert.equal(updated.average, 4.7);
});

test('parseStoredReviews handles corrupt JSON and mergeReviews prepends user entries', () => {
  assert.deepEqual(parseStoredReviews(null), []);
  assert.deepEqual(parseStoredReviews('{not json'), []);
  assert.deepEqual(parseStoredReviews('[{"id":123}]'), []);

  const validRaw = JSON.stringify([
    {
      id: 'user-42',
      name: 'Harpreet',
      rating: 5,
      service: 'Bridal Makeup',
      text: 'Flawless HD makeup for my sister wedding.',
      dateLabel: 'Dec 26, 2026',
    },
  ]);
  const parsed = parseStoredReviews(validRaw);
  assert.equal(parsed.length, 1);

  const merged = mergeReviews(parsed, FEATURED_REVIEWS);
  assert.equal(merged.length, FEATURED_REVIEWS.length + 1);
  assert.equal(merged[0].name, 'Harpreet');
  assert.equal(merged[0].isUserSubmitted, true);
});

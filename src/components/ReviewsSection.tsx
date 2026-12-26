import { useState, type FormEvent } from 'react';
import { Sparkles, Star } from 'lucide-react';
import { SALON_SERVICES, type SalonReview } from '../data/salonData';
import { validateReview } from '../utils/salonLogic';

interface ReviewsSectionProps {
  reviews: SalonReview[];
  overallRating: number;
  totalReviews: number;
  onAddReview: (review: SalonReview) => void;
}

const STAR_VALUES = [1, 2, 3, 4, 5] as const;

export function ReviewsSection({
  reviews,
  overallRating,
  totalReviews,
  onAddReview,
}: ReviewsSectionProps) {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [service, setService] = useState('');
  const [text, setText] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const displayStarCount = hoveredRating ?? rating;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateReview({ name, rating, service, text });
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmittedNotice(false);
      return;
    }

    const newReview: SalonReview = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      rating,
      service: service.trim() || 'Salon Visit',
      text: text.trim(),
      dateLabel: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      isUserSubmitted: true,
    };

    onAddReview(newReview);
    setName('');
    setRating(5);
    setService('');
    setText('');
    setErrors({});
    setSubmittedNotice(true);
  };

  return (
    <section id="reviews" className="bg-white py-20 sm:py-24 border-y border-[#1A1A1A]/8">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header + Aggregate Rating */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-[#1A1A1A]/10 pb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#4A5D4E]">
              Client Stories
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-tight tracking-tight text-[#1A1A1A] [text-wrap:balance]">
              Trusted by Amritsar Guests
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-serif text-5xl font-medium text-[#1A1A1A] tabular-nums leading-none">
              {overallRating.toFixed(1)}
            </span>
            <div>
              <div className="flex items-center gap-0.5" aria-label={`Rated ${overallRating.toFixed(1)} out of 5 stars`}>
                {STAR_VALUES.map((star) => (
                  <Star
                    key={star}
                    className={`h-4 w-4 ${
                      star <= Math.round(overallRating)
                        ? 'fill-[#C5A059] text-[#C5A059]'
                        : 'text-[#1A1A1A]/20'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-1 text-xs font-medium text-[#2C2A27]/70 tabular-nums">
                {overallRating.toFixed(1)} / 5.0 ★ · Based on {totalReviews}+ Reviews
              </p>
            </div>
          </div>
        </div>

        {/* Reviews Grid + Write a Review Form */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Reviews Feed */}
          <div className="lg:col-span-7 space-y-5">
            {reviews.map((review) => (
              <article
                key={review.id}
                className={`rounded-sm border p-6 transition-colors ${
                  review.isUserSubmitted
                    ? 'bg-[#E9EEE9]/45 border-[#4A5D4E]/30 animate-soft-fade'
                    : 'bg-[#FAF9F6] border-[#1A1A1A]/8'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#1A1A1A]">
                      {review.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#2C2A27]/65">
                      {review.service}
                      <span aria-hidden="true"> · </span>
                      {review.dateLabel}
                      {review.isUserSubmitted && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span className="font-medium text-[#4A5D4E]">Saved locally</span>
                        </>
                      )}
                    </p>
                  </div>

                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {STAR_VALUES.map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${
                          star <= review.rating
                            ? 'fill-[#C5A059] text-[#C5A059]'
                            : 'text-[#1A1A1A]/15'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#2C2A27]/85 sm:text-[15px]">
                  “{review.text}”
                </p>

                {/* Intentional photo placeholder for Rimpy Aulakh's blue chrome floral nails */}
                {review.photoPlaceholder && (
                  <div className="mt-5 flex items-center gap-4 rounded-sm border border-dashed border-[#4A5D4E]/35 bg-gradient-to-r from-[#E9EEE9]/70 via-[#FAF9F6] to-[#E6EEF5]/70 p-4">
                    <div
                      aria-hidden="true"
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-sm bg-gradient-to-br from-[#3B5998]/85 via-[#6C92C4]/75 to-[#E6EEF5] text-white shadow-inner"
                    >
                      <Sparkles className="h-6 w-6" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#1A1A1A]">
                        {review.photoPlaceholder.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#2C2A27]/65">
                        {review.photoPlaceholder.caption} — ready for client nail photo.
                      </p>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* Live "Write a Review" Form */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-sm bg-[#FAF9F6] p-6 border border-[#1A1A1A]/10 sm:p-7"
            >
              <h3 className="font-serif text-2xl font-medium text-[#1A1A1A]">
                Write a Review
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#2C2A27]/70">
                Visited Heaven Unisex Salon recently? Share your experience — your review
                appears instantly at the top of the list and stays saved in your browser.
              </p>

              <div className="mt-5 space-y-4">
                {/* Name */}
                <div>
                  <label
                    htmlFor="review-name"
                    className="block text-xs font-semibold text-[#1A1A1A]"
                  >
                    Your Name <span className="text-[#A6823D]">*</span>
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                    }}
                    placeholder="e.g. Anjali Sharma"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#1A1A1A]/18 bg-white px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#2C2A27]/40 focus:border-[#C5A059] focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#9B2C2C]">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Interactive Star Rating */}
                <div>
                  <span
                    id="review-rating-label"
                    className="block text-xs font-semibold text-[#1A1A1A]"
                  >
                    Star Rating <span className="text-[#A6823D]">*</span>
                  </span>
                  <div
                    role="radiogroup"
                    aria-labelledby="review-rating-label"
                    onMouseLeave={() => setHoveredRating(null)}
                    className="mt-1.5 flex items-center gap-1"
                  >
                    {STAR_VALUES.map((star) => {
                      const active = star <= displayStarCount;
                      return (
                        <button
                          key={star}
                          type="button"
                          role="radio"
                          aria-checked={rating === star}
                          aria-label={`${star} star${star > 1 ? 's' : ''}`}
                          onMouseEnter={() => setHoveredRating(star)}
                          onClick={() => {
                            setRating(star);
                            if (errors.rating) setErrors((prev) => ({ ...prev, rating: '' }));
                          }}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-sm transition-transform hover:scale-110 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
                        >
                          <Star
                            className={`h-6 w-6 transition-colors ${
                              active
                                ? 'fill-[#C5A059] text-[#C5A059]'
                                : 'text-[#1A1A1A]/20'
                            }`}
                          />
                        </button>
                      );
                    })}
                    <span className="ml-2 text-xs font-medium text-[#2C2A27]/70 tabular-nums">
                      {rating} / 5
                    </span>
                  </div>
                  {errors.rating && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#9B2C2C]">
                      {errors.rating}
                    </p>
                  )}
                </div>

                {/* Service Taken (Optional) */}
                <div>
                  <label
                    htmlFor="review-service"
                    className="block text-xs font-semibold text-[#1A1A1A]"
                  >
                    Service Taken{' '}
                    <span className="font-normal text-[#2C2A27]/55">(Optional)</span>
                  </label>
                  <select
                    id="review-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#1A1A1A]/18 bg-white px-3.5 py-2.5 text-sm text-[#1A1A1A] focus:border-[#C5A059] focus:outline-none"
                  >
                    <option value="">Select a service (optional)</option>
                    {SALON_SERVICES.map((item) => (
                      <option key={item.id} value={item.name}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Review Text */}
                <div>
                  <label
                    htmlFor="review-text"
                    className="block text-xs font-semibold text-[#1A1A1A]"
                  >
                    Your Review <span className="text-[#A6823D]">*</span>
                  </label>
                  <textarea
                    id="review-text"
                    rows={4}
                    required
                    value={text}
                    onChange={(e) => {
                      setText(e.target.value);
                      if (errors.text) setErrors((prev) => ({ ...prev, text: '' }));
                    }}
                    placeholder="Tell others about your haircut, nail art, makeup, or salon experience..."
                    aria-invalid={Boolean(errors.text)}
                    className="mt-1.5 w-full rounded-sm border border-[#1A1A1A]/18 bg-white px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#2C2A27]/40 focus:border-[#C5A059] focus:outline-none"
                  />
                  {errors.text && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#9B2C2C]">
                      {errors.text}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-sm bg-[#1A1A1A] px-5 py-3 text-sm font-semibold text-[#FAF9F6] transition-colors duration-150 hover:bg-[#C5A059] hover:text-[#1A1A1A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
                >
                  Submit Review
                </button>

                {submittedNotice && (
                  <p
                    role="status"
                    className="text-center text-xs font-medium text-[#4A5D4E]"
                  >
                    Thank you! Your review has been added to the top of the list.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

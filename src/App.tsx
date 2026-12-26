import { useEffect, useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { BookingSection } from './components/BookingSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactFooter } from './components/ContactFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import {
  FEATURED_REVIEWS,
  REVIEWS_STORAGE_KEY,
  SALON_INFO,
  type SalonReview,
  type ServiceCategoryId,
} from './data/salonData';
import {
  computeOverallRating,
  mergeReviews,
  parseStoredReviews,
} from './utils/salonLogic';

export default function App() {
  const [userReviews, setUserReviews] = useState<SalonReview[]>(() => {
    try {
      return parseStoredReviews(window.localStorage.getItem(REVIEWS_STORAGE_KEY));
    } catch {
      return [];
    }
  });

  const [preselectedCategory, setPreselectedCategory] = useState<
    ServiceCategoryId | undefined
  >(undefined);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(
    undefined
  );
  const [preselectNonce, setPreselectNonce] = useState(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(userReviews));
    } catch {
      // Ignore storage quota errors in restricted contexts
    }
  }, [userReviews]);

  const allReviews = useMemo(
    () => mergeReviews(userReviews, FEATURED_REVIEWS),
    [userReviews]
  );

  const ratingStats = useMemo(
    () =>
      computeOverallRating(
        allReviews,
        SALON_INFO.baseRating,
        SALON_INFO.baseReviewCount
      ),
    [allReviews]
  );

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForBooking = (
    category: ServiceCategoryId,
    serviceName: string
  ) => {
    setPreselectedCategory(category);
    setPreselectedService(serviceName);
    setPreselectNonce((n) => n + 1);
    scrollToBooking();
  };

  const handleAddReview = (review: SalonReview) => {
    setUserReviews((prev) => [review, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A]">
      <Navbar onBookClick={scrollToBooking} />

      <main>
        <Hero
          overallRating={ratingStats.average}
          totalReviews={ratingStats.totalCount}
          onBookClick={scrollToBooking}
        />
        <ServicesSection onSelectServiceForBooking={handleSelectServiceForBooking} />
        <GallerySection />
        <BookingSection
          preselectedCategory={preselectedCategory}
          preselectedService={preselectedService}
          preselectNonce={preselectNonce}
        />
        <ReviewsSection
          reviews={allReviews}
          overallRating={ratingStats.average}
          totalReviews={ratingStats.totalCount}
          onAddReview={handleAddReview}
        />
      </main>

      <ContactFooter />
      <FloatingWhatsApp />
    </div>
  );
}

import { BestsellersSection } from '@/components/store/BestsellersSection';
import { CategoryRow } from '@/components/store/CategoryRow';
import { EditorialBanner } from '@/components/store/EditorialBanner';
import { HeroBanner } from '@/components/store/HeroBanner';
import { NewArrivalsSection } from '@/components/store/NewArrivalsSection';
import { OccasionCarousel } from '@/components/store/OccasionCarousel';
import { OurStorySection } from '@/components/store/OurStorySection';
import { PromoTicker } from '@/components/store/PromoTicker';
import { TrustStrip } from '@/components/store/TrustStrip';

export default function HomePage() {
  return (
    <div className="bg-white">
      <PromoTicker />
      <HeroBanner />
      <CategoryRow />
      <BestsellersSection />
      <EditorialBanner />
      <OccasionCarousel />
      <NewArrivalsSection />
      <OurStorySection />
      <TrustStrip />
    </div>
  );
}

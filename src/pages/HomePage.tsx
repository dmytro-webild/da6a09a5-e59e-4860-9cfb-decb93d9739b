import ContactCta from '@/components/sections/contact/ContactCta';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import FeaturesMediaCards from '@/components/sections/features/FeaturesMediaCards';
import HeroBillboardBrand from '@/components/sections/hero/HeroBillboardBrand';
import MetricsFeatureCards from '@/components/sections/metrics/MetricsFeatureCards';
import TestimonialColumnMarqueeCards from '@/components/sections/testimonial/TestimonialColumnMarqueeCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBillboardBrand
      brand="Creating Extraordinary Events"
      description="Hamsa Luxe delivers exceptional hospitality professionals, breathtaking floral designs, and refined event décor for unforgettable celebrations."
      primaryButton={{
        text: "Request a Consultation",
        href: "#contact",
      }}
      secondaryButton={{
        text: "View Our Portfolio",
        href: "#portfolio",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/view-elegant-luxurious-wedding-stationery-planner-resources_23-2150166944.jpg"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="staffing" data-section="staffing">
    <SectionErrorBoundary name="staffing">
          <FeaturesMediaCards
      tag="Expertise"
      title="Hospitality Staffing"
      description="Excellence in service, poise, and professional presentation."
      items={[
        {
          title: "Professional Servers",
          description: "Highly trained staff for formal dinners and events.",
          imageSrc: "http://img.b2bpic.net/free-photo/bartender-pours-cocktail-mix-into-glass_140725-4949.jpg",
        },
        {
          title: "Bartenders & Captains",
          description: "Master mixologists and floor captains for your convenience.",
          imageSrc: "http://img.b2bpic.net/free-photo/glass-vases-with-burning-white-candles_1304-4959.jpg",
        },
        {
          title: "Kosher Specialists",
          description: "Dedicated professionals experienced in kosher event standards.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-bartender-preparing-drink_23-2150346959.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="floral" data-section="floral">
    <SectionErrorBoundary name="floral">
          <FeaturesMediaCards
      tag="Design"
      title="Luxury Floral Design"
      description="Bespoke arrangements tailored to your vision and venue."
      items={[
        {
          title: "Bridal Florals",
          description: "Hand-crafted bouquets and intricate ceremony designs.",
          imageSrc: "http://img.b2bpic.net/free-photo/blooming-flowers-table-garden_1304-4038.jpg",
        },
        {
          title: "Tablescape Concept",
          description: "Luxury centerpieces that define the reception atmosphere.",
          imageSrc: "http://img.b2bpic.net/free-photo/greenery-bouquet-with-roses-stand-feast-table_8353-11476.jpg",
        },
        {
          title: "Large Installations",
          description: "Breathtaking chuppahs and statement floral backgrounds.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-bouquet-white-flowers-vase-wedding-ceremony_181624-33238.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="portfolio" data-section="portfolio">
    <SectionErrorBoundary name="portfolio">
          <FeaturesImageBento
      tag="Showcase"
      title="Event Styling & Decor"
      description="Refined details that weave luxury into every celebration."
      items={[
        {
          title: "Tablescapes",
          description: "Curated place settings.",
          imageSrc: "http://img.b2bpic.net/free-photo/details-such-beautiful-table-restaurant_8353-10616.jpg",
        },
        {
          title: "Lighting",
          description: "Atmospheric candle design.",
          imageSrc: "http://img.b2bpic.net/free-photo/decorwedding-table-restaurant_8353-9959.jpg",
        },
        {
          title: "Rentals",
          description: "Luxury furniture coordination.",
          imageSrc: "http://img.b2bpic.net/free-photo/champagne-flutes-decorated-with-tiny-roses-stand-table_8353-611.jpg",
        },
        {
          title: "Backdrops",
          description: "Statement architectural decor.",
          imageSrc: "http://img.b2bpic.net/free-photo/glasses-table_1157-17816.jpg",
        },
        {
          title: "Lounge",
          description: "Sophisticated guest seating.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-dining-tables-without-food_23-2150157794.jpg",
        },
        {
          title: "Full Styling",
          description: "End-to-end vision planning.",
          imageSrc: "http://img.b2bpic.net/free-photo/flaxen-package-lies-sparkling-flatware_1304-3242.jpg",
        },
        {
          title: "Private Estate",
          description: "Transformative event staging.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-bouquet-roses-is-grass_8353-9602.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsFeatureCards
      tag="Presence"
      title="Regional Expertise"
      description="Serving the Tri-State area with unwavering attention to detail."
      metrics={[
        {
          value: "15+",
          title: "Years of Experience",
          features: [
            "Expert Hospitality",
            "Custom Florals",
            "Refined Styling",
          ],
        },
        {
          value: "500+",
          title: "Events Curated",
          features: [
            "Weddings",
            "Galas",
            "Private Parties",
          ],
        },
        {
          value: "4",
          title: "Regional Hubs",
          features: [
            "NYC",
            "NJ",
            "CT",
            "Tri-State",
          ],
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialColumnMarqueeCards
      tag="Trust"
      title="Testimonials"
      description="Experiences of elegance and seamless perfection."
      testimonials={[
        {
          name: "Sarah & James",
          role: "Wedding",
          quote: "The most professional hospitality team we've ever worked with. Simply seamless.",
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-festive-table-setting-with-scandinavian-decor-details-wooden-surface_169016-10950.jpg",
        },
        {
          name: "Elena R.",
          role: "Private Gala",
          quote: "Breathtaking floral designs that transformed the entire ballroom. Exquisite.",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-wedding-table-arrangement-with-plates_23-2149436425.jpg",
        },
        {
          name: "David W.",
          role: "Corporate Client",
          quote: "An unparalleled level of service and attention to our event decor requirements.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-white-bridal-shoes-standing-table-room_1157-13269.jpg",
        },
        {
          name: "Linda M.",
          role: "Private Event",
          quote: "Hamsa Luxe made our vision a reality. Truly refined and luxurious execution.",
          imageSrc: "http://img.b2bpic.net/free-photo/restaurant-hall-with-turquoise-chairs-french-windows-navy-coloured-ceiling_140725-8448.jpg",
        },
        {
          name: "Rachel K.",
          role: "Wedding",
          quote: "Every detail, from the florals to the service, was handled with perfection.",
          imageSrc: "http://img.b2bpic.net/free-photo/client-presents-passport-check-process-hotel-concierge-reviewing-id-info-validate-online-room-booking-executive-manager-travelling-business-trip-stays-five-star-resort_482257-70518.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Inquiry"
      text="Start your journey toward an extraordinary celebration."
      primaryButton={{
        text: "Request a Consultation",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Contact Us",
        href: "#",
      }}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}

import AboutFeaturesSplit from '@/components/sections/about/AboutFeaturesSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqTwoColumn from '@/components/sections/faq/FaqTwoColumn';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import FeaturesTaggedCards from '@/components/sections/features/FeaturesTaggedCards';
import HeroTiltedCards from '@/components/sections/hero/HeroTiltedCards';
import TestimonialTrustCard from '@/components/sections/testimonial/TestimonialTrustCard';
import { CheckCircle, MapPin, Zap } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroTiltedCards
      tag="Webdesign · Eelde"
      title="Een website waar uw bedrijf op kan bouwen."
      description="Ik ontwerp en bouw websites voor ondernemers in Eelde en omgeving. Duidelijke taal, een vaste prijs vooraf en een aanspreekpunt dat u direct spreekt."
      primaryButton={{
        text: "Bel direct",
        href: "tel:0614411162",
      }}
      secondaryButton={{
        text: "Stuur een bericht",
        href: "mailto:pikinrio@outlook.com",
      }}
      items={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/cup-near-cloth-twig_23-2147811262.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/dark-border-template-splattered-scratch_1194-9589.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-abstract-background-with-digital-particle-design_1048-12790.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/paper-cut-abstract-background-3d-clean-dark-carving-art-paper-craft-black-waves-minimalistic-modern-design-business-presentations_1217-2497.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-geometric-background-shapes-texture_1194-306780.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="diensten" data-section="diensten">
    <SectionErrorBoundary name="diensten">
          <FeaturesTaggedCards
      tag="Wat ik bouw"
      title="Diensten die resultaat boeken"
      description="Ik help ondernemers groeien met websites die er niet alleen goed uitzien, maar ook converteren."
      items={[
        {
          tag: "Websites",
          title: "Bedrijfswebsite",
          description: "Een heldere site die in één oogopslag laat zien wie u bent, wat u doet en hoe u te bereiken bent.",
          primaryButton: {
            text: "Meer info",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/programming-background-collage_23-2149901769.jpg",
        },
        {
          tag: "E-commerce",
          title: "Webshop",
          description: "Producten online verkopen, met een bestelproces dat overzichtelijk en betrouwbaar aanvoelt.",
          primaryButton: {
            text: "Meer info",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/cyber-monday-shopping-cart-with-neon-lights-online-sales_23-2152033026.jpg",
        },
        {
          tag: "Onderhoud",
          title: "Redesign & Onderhoud",
          description: "Bestaande website verouderd? Ik maak 'm up-to-date en houd 'm veilig en snel.",
          primaryButton: {
            text: "Meer info",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/gear-front-side-white-background_187299-40157.jpg",
        },
        {
          tag: "SEO",
          title: "Vindbaarheid",
          description: "Zorg dat klanten uw bedrijf daadwerkelijk vinden wanneer ze ernaar zoeken via Google.",
          primaryButton: {
            text: "Meer info",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/seo-analysis-business-meeting_53876-94819.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="werkwijze" data-section="werkwijze">
    <SectionErrorBoundary name="werkwijze">
          <FeaturesImageBento
      tag="Van kennismaking tot livegang"
      title="Mijn werkwijze"
      description="Een transparant proces zonder verrassingen."
      items={[
        {
          title: "01. Kennismaking",
          description: "Kort gesprek over uw wensen.",
          imageSrc: "http://img.b2bpic.net/free-photo/mobile-phone-with-check-list-screen_107791-17459.jpg",
        },
        {
          title: "02. Ontwerp",
          description: "Passend ontwerp met uw feedback.",
          imageSrc: "http://img.b2bpic.net/free-photo/shopping-purchase-order-discount-concept_53876-120434.jpg",
        },
        {
          title: "03. Bouw",
          description: "Ik bouw de site en houd u op de hoogte.",
          imageSrc: "http://img.b2bpic.net/free-photo/circuit-board-close-up-with-different-connections_23-2149174337.jpg",
        },
        {
          title: "04. Oplevering",
          description: "Livegang en support na afloop.",
          imageSrc: "http://img.b2bpic.net/free-photo/multicolored-growth-cones-with-copy-space_23-2148780631.jpg",
        },
        {
          title: "Samen sparren",
          description: "Bel of mail altijd voor vragen.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-retro-computer_23-2151004366.jpg",
        },
        {
          title: "Transparant",
          description: "Vaste prijs vooraf, geen gedoe.",
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-banners-sales-promo_23-2150653388.jpg",
        },
        {
          title: "Lokaal",
          description: "Dichtbij in Eelde, Drenthe.",
          imageSrc: "http://img.b2bpic.net/free-photo/defocused-metallic-strings_53876-95116.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="over-mij" data-section="over-mij">
    <SectionErrorBoundary name="over-mij">
          <AboutFeaturesSplit
      tag="Over mij"
      title="Jetsse Visser — achter Visser Digitaal"
      description="Visser Digitaal ben ik, Jetsse Visser. Ik bouw websites voor bedrijven in en rond Eelde. Geen ellenlange trajecten of onduidelijke offertes — gewoon een website die werkt, gemaakt door iemand die dichtbij zit."
      items={[
        {
          icon: CheckCircle,
          title: "Direct contact",
          description: "U spreekt altijd met mij persoonlijk.",
        },
        {
          icon: Zap,
          title: "Vaste prijzen",
          description: "Heldere offertes zonder verrassingen.",
        },
        {
          icon: MapPin,
          title: "Lokaal in Eelde",
          description: "Dichtbij, betrokken en altijd bereikbaar.",
        },
      ]}
      imageSrc="https://storage.googleapis.com/webild/users/user_3GrEbc7M7UIcfSVgdmiuRy8ynVm/uploaded-1787660063217-ae3qjbh2.png"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialTrustCard
      quote="Een website waar je echt op kunt bouwen. Jetsse was makkelijk bereikbaar en dacht enorm goed mee met mijn onderneming."
      rating={5}
      author="Lokale Ondernemer uit Eelde"
      avatars={[
        {
          name: "Klant 1",
          imageSrc: "http://img.b2bpic.net/free-photo/fashion-portrait-young-elegant-woman_1328-4107.jpg",
        },
        {
          name: "Klant 2",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-drinking-iced-coffee_23-2149624093.jpg",
        },
        {
          name: "Klant 3",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-with-long-brown-hair-black-t-shirt-white-jacket_613910-8245.jpg",
        },
        {
          name: "Klant 4",
          imageSrc: "http://img.b2bpic.net/free-photo/fun-indoors-restaurant-love-cheerful_1301-327.jpg",
        },
        {
          name: "Klant 5",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-woman-with-curly-hair-posing_23-2148728584.jpg",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqTwoColumn
      tag="Vragen"
      title="Veelgestelde vragen"
      description="Antwoorden op de meest gestelde vragen over mijn werkwijze."
      items={[
        {
          question: "Hoe lang duurt een websiteproject?",
          answer: "Meestal tussen de 2 en 4 weken, afhankelijk van de complexiteit.",
        },
        {
          question: "Wat kost een website bij Visser Digitaal?",
          answer: "Ik hanteer een vaste prijs vooraf, afhankelijk van uw specifieke wensen.",
        },
        {
          question: "Help je ook bij het onderhoud?",
          answer: "Zeker, ik houd uw site up-to-date en veilig.",
        },
        {
          question: "Kan ik zelf wijzigingen aanbrengen?",
          answer: "Ja, de websites zijn eenvoudig door u zelf te beheren.",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Contact"
      text="Neem contact op voor een vrijblijvende kennismaking. Meestal ontvangt u dezelfde dag nog een reactie."
      primaryButton={{
        text: "Bel direct: 06 14 41 11 62",
        href: "tel:0614411162",
      }}
      secondaryButton={{
        text: "Mail: pikinrio@outlook.com",
        href: "mailto:pikinrio@outlook.com",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}

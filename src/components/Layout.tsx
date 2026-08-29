import FooterMinimal from '@/components/sections/footer/FooterMinimal';
import NavbarDropdown from '@/components/ui/NavbarDropdown';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Mail, Phone } from "lucide-react";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
  {
    "name": "Diensten",
    "href": "#diensten"
  },
  {
    "name": "Werkwijze",
    "href": "#werkwijze"
  },
  {
    "name": "Over mij",
    "href": "#over-mij"
  },
  {
    "name": "Contact",
    "href": "#contact"
  },
  {
    "name": "Hero",
    "href": "#hero"
  },
  {
    "name": "Testimonials",
    "href": "#testimonials"
  },
  {
    "name": "Faq",
    "href": "#faq"
  }
];

  return (
    <StyleProvider buttonVariant="bubble" siteBackground="floatingGradient" heroBackground="cornerGlow">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarDropdown
      logo="Visser Digitaal"
      ctaButton={{
        text: "Bel direct",
        href: "tel:0615870035",
      }}
     navItems={navItems} />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterMinimal
      brand="Visser Digitaal"
      copyright="© 2026 Visser Digitaal — Jetsse Visser, Eelde"
      socialLinks={[
        {
          icon: Mail,
          href: "mailto:pikinrio@outlook.com",
        },
        {
          icon: Phone,
          href: "tel:0615870035",
        },
      ]}
    />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}

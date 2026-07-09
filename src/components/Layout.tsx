import FooterBrand from '@/components/sections/footer/FooterBrand';
import NavbarFloating from '@/components/ui/NavbarFloating';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
  {
    "name": "Staffing",
    "href": "#staffing"
  },
  {
    "name": "Floral",
    "href": "#floral"
  },
  {
    "name": "Portfolio",
    "href": "#portfolio"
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
    "name": "Metrics",
    "href": "#metrics"
  },
  {
    "name": "Testimonials",
    "href": "#testimonials"
  }
];

  return (
    <StyleProvider buttonVariant="arrow" siteBackground="gridDots" heroBackground="gradientBars">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarFloating
      logo="Hamsa Luxe"
      ctaButton={{
        text: "Consultation",
        href: "#contact",
      }}
     navItems={navItems} />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterBrand
      brand="Hamsa Luxe"
      columns={[
        {
          items: [
            {
              label: "Services",
            },
            {
              label: "Portfolio",
            },
            {
              label: "Consultation",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
            },
            {
              label: "Terms of Service",
            },
          ],
        },
        {
          items: [
            {
              label: "Instagram",
            },
            {
              label: "Pinterest",
            },
            {
              label: "LinkedIn",
            },
          ],
        },
      ]}
    />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}

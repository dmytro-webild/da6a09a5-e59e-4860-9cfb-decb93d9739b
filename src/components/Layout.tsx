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
      "name": "Testimonials",
      "href": "#testimonials"
    }
  ];

  return (
    <StyleProvider buttonVariant="arrow" siteBackground="none" heroBackground="none">
      <div className="fixed inset-0 z-[-1]">
        <img 
          src="https://storage.googleapis.com/webild/users/user_3GEz1n3oxKMP5qv5E0IRXfgtybC/uploaded-1784417740467-uq0gbxc3.png" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
      </div>
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarFloating
          logo="Hamsa Luxe"
          ctaButton={{
            text: "Consultation",
            href: "#contact",
          }}
          navItems={navItems}
        />
      </SectionErrorBoundary>
      <main className="flex-grow flex flex-col gap-0">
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
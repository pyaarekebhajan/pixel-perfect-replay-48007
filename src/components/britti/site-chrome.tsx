import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { SchoolImage } from "@/components/britti/school-image";
import { campuses, site } from "@/content/site";

function NavigationLink({
  item,
  mobile = false,
}: {
  item: (typeof site.navigation)[number];
  mobile?: boolean;
}) {
  const link =
    item.href === "/admissions" ? (
      <Link to="/admissions" className={mobile ? "mobile-nav-link" : "site-nav-link"}>
        {item.label}
      </Link>
    ) : (
      <a href={item.href} className={mobile ? "mobile-nav-link" : "site-nav-link"}>
        {item.label}
      </a>
    );

  return mobile ? <DialogClose asChild>{link}</DialogClose> : link;
}

function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-container site-header-inner">
        <Link to="/" className="brand-link" aria-label={site.name}>
          <SchoolImage image={site.logo} className="brand-logo" priority />
        </Link>

        <nav className="desktop-nav" aria-label={site.header.navigationLabel}>
          <ul className="desktop-nav-list">
            {site.navigation.map((item) => (
              <li key={item.label}>
                <NavigationLink item={item} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <Button asChild size="sm" className="header-enquire">
            <Link to="/admissions">{site.header.enquireLabel}</Link>
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="mobile-menu-trigger">
                {site.header.mobileMenuLabel}
              </Button>
            </DialogTrigger>
            <DialogContent className="mobile-menu-content">
              <DialogHeader className="mobile-menu-heading">
                <DialogTitle>{site.header.mobileMenuTitle}</DialogTitle>
                <DialogDescription>{site.header.mobileMenuDescription}</DialogDescription>
              </DialogHeader>
              <nav aria-label={site.header.navigationLabel}>
                <ul className="mobile-nav-list">
                  {site.navigation.map((item) => (
                    <li key={item.label}>
                      <NavigationLink item={item} mobile />
                    </li>
                  ))}
                </ul>
              </nav>
              <DialogClose asChild>
                <Button asChild className="mobile-menu-enquire" size="lg">
                  <Link to="/admissions">{site.header.mobileEnquireLabel}</Link>
                </Button>
              </DialogClose>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-top">
          <h2 className="footer-heading">{site.footer.heading}</h2>
          <div className="footer-campus-list">
            {campuses.map((campus) => (
              <section className="footer-campus" key={campus.id}>
                <h3>{campus.name}</h3>
                <address>{campus.address}</address>
                <a href={`tel:${campus.phone.replaceAll(" ", "")}`}>{campus.phone}</a>
                <a href={`mailto:${campus.email}`}>{campus.email}</a>
              </section>
            ))}
          </div>
          <div className="footer-socials">
            <h3>{site.footer.socialHeading}</h3>
            <ul>
              {site.footer.socialLinks.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noreferrer">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="footer-copyright">{site.footer.copyright}</p>
      </div>
    </footer>
  );
}

function whatsappUrl(campus: (typeof campuses)[number]) {
  const message = site.whatsapp.prefilledMessage.replace("{campus}", campus.name);
  const digits = campus.phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

function WhatsAppChooser() {
  return (
    <div className="whatsapp-dock">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" className="whatsapp-trigger">
            <MessageCircle aria-hidden="true" />
            {site.whatsapp.triggerLabel}
          </Button>
        </DialogTrigger>
        <DialogContent className="whatsapp-dialog-content">
          <DialogHeader>
            <DialogTitle>{site.whatsapp.dialogTitle}</DialogTitle>
            <DialogDescription>{site.whatsapp.dialogDescription}</DialogDescription>
          </DialogHeader>
          <ul className="whatsapp-campus-list">
            {campuses.map((campus) => (
              <li key={campus.id}>
                <a href={whatsappUrl(campus)} target="_blank" rel="noreferrer">
                  <span>{campus.shortName}</span>
                  <span>{site.whatsapp.numberStatus}</span>
                </a>
              </li>
            ))}
          </ul>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <SiteHeader />
      {children}
      <WhatsAppChooser />
      <SiteFooter />
    </div>
  );
}
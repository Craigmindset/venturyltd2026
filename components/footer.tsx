import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { footerNavGroups } from "@/lib/navigation";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">
              Ventuty Nigeria
            </h3>
            <p className="text-muted-foreground mb-6">
              Leading provider of safety and automation solutions across West
              Africa.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-primary hover:text-primary/80 transition-colors"
              >
                <span className="text-sm font-semibold">f</span>
              </a>
              <a
                href="#"
                className="text-primary hover:text-primary/80 transition-colors"
              >
                <span className="text-sm font-semibold">𝕏</span>
              </a>
              <a
                href="#"
                className="text-primary hover:text-primary/80 transition-colors"
              >
                <span className="text-sm font-semibold">in</span>
              </a>
            </div>
          </div>

          {footerNavGroups.map((group) => (
            <div key={group.title}>
              <h4 className="text-lg font-semibold text-foreground mb-4">
                {group.title}
              </h4>
              <div className="space-y-3">
                {group.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {/* Address */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              Address
            </h4>
            <p className="text-muted-foreground leading-relaxed">
              12, Ogbunanali Street,
              <br />
              Garrison, Portharcourt
              <br />
              Nigeria
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">
              Contact Us
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href="tel:+2348068169899"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  +234 806 816 9899
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href="tel:+2349132305673"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  +234 913 230 5673
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href="mailto:venturynigeria@gmail.com"
                  className="text-muted-foreground hover:text-primary transition-colors break-all"
                >
                  venturynigeria@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-border pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © {currentYear} Ventuty Nigeria Limited. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs mt-2">
            Designed and built with excellence | Privacy Policy | Terms of
            Service
          </p>
        </div>
      </div>
    </footer>
  );
}

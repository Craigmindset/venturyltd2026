import Link from "next/link";
import { services } from "@/lib/services";

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our core service offerings and jump straight to the full
            details.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services#${service.slug}`}
              className="group block overflow-hidden rounded-3xl border border-border bg-background transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
            >
              <div className="mb-4 h-56 bg-gradient-to-br from-primary/20 to-primary/5 rounded-t-3xl border-b border-border flex items-center justify-center text-muted-foreground text-sm">
                Image Placeholder
              </div>
              <div className="px-6 pb-8 pt-5">
                <h3 className="text-xl font-semibold text-foreground">
                  {service.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

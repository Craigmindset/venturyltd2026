import Link from "next/link";
import Image from "next/image";
import { services } from "@/lib/services";

const imageMap: Record<string, string> = {
  'process-optimization': '/process-optimization.jpg',
  'alarm-management': '/Alarm-manangement.jpg',
  'instrument-maintenance': '/instrument-maintenance.jpg',
  'loop-checking-and-commissioning': '/loop-cheching.jpg',
  'shutdown-turnaround-and-maintenance-stam': '/STAM.jpg',
  'factory-acceptance-test-fat-and-site-acceptance-test-sat': '/FAT-site-acceptance.jpg',
  'field-instrument-installation': '/field-instrument-installation.jpg',
  'instrument-calibration': '/Instrument Calibration.jpg',
  'instrument-troubleshooting': '/instrument-troubleshooting.jpg',
}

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
          {services.map((service) => {
            const img = imageMap[service.slug]
            return (
              <Link
                key={service.slug}
                href={`/services#${service.slug}`}
                className="group block overflow-hidden rounded-3xl border border-border bg-background transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
              >
                <div className="relative mb-4 h-56 rounded-t-3xl border-b border-border overflow-hidden bg-slate-900/40">
                  {img ? (
                    <Image src={img} alt={service.title} fill className="object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-muted-foreground text-sm">
                      Image Placeholder
                    </div>
                  )}
                </div>

                <div className="px-6 pb-8 pt-5">
                  <h3 className="text-xl font-semibold text-foreground">
                    {service.title}
                  </h3>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  );
}

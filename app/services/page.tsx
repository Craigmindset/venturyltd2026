import Link from "next/link"
import Image from 'next/image'
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { services } from '@/lib/services'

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

export const metadata = {
  title: "Services | Ventuty Nigeria Limited",
  description:
    "Explore Ventuty Nigeria's instrumentation, control, and safety services for industrial operations.",
}

export default function ServicesPage() {
  return (
    <main className="bg-background text-foreground">
      <Navbar />
      <section
        className="relative overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage:
            'radial-gradient(circle at top, rgba(34,162,87,0.15), transparent 38%), linear-gradient(180deg, #0a0a0a, #111111)',
        }}
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              Our Services
            </p>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Instrumentation, Control & Safety Services Built for Reliable
              Operations
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Ventuty Nigeria provides end-to-end instrumentation and control
              solutions for industrial operations. From installation and
              commissioning to calibration, maintenance, and safety systems, our
              team delivers practical support that keeps your plant running
              safely and efficiently.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.slug}
              id={service.slug}
              className="group rounded-3xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
                <div className="relative mb-6 h-56 overflow-hidden rounded-3xl bg-slate-900/50 ring-1 ring-border">
                  {imageMap[service.slug] ? (
                    <Image src={imageMap[service.slug]} alt={service.title} fill className="object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-muted-foreground text-sm">
                      Image Placeholder
                    </div>
                  )}
                </div>

                <h2 className="text-xl font-semibold text-foreground">
                  {service.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {service.description}
                </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 rounded-3xl border border-border bg-background/80 p-10 text-center shadow-sm sm:p-14">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
                Ready to connect?
              </p>
              <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">
                Let&apos;s discuss how Ventuty can support your next project.
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-base leading-7 text-muted-foreground">
                Whether you need commissioning support, system upgrades, or
                instrumentation maintenance, our experts are available to help
                you plan and execute the right solution for your facility.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:bg-primary/90"
              >
                Contact Us
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full border border-border px-8 py-3 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
import Link from "next/link";

export default function SafetySection() {
  return (
    <section id="safety" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Safety is Important
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We help you build safer processes with proven safety engineering,
            commissioning, and maintenance support designed for industrial
            operations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex items-center justify-center">
            <div className="relative w-full overflow-hidden rounded-3xl border border-border bg-slate-950/70 shadow-sm sm:max-w-xl h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5" />
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-sm font-medium">
                Safety Image Placeholder
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-foreground mb-4">
                Safety Comes First
              </h3>
              <p className="text-muted-foreground text-lg leading-8">
                Ventuty delivers safety-first instrumentation and control
                services that prioritize your people, plant, and process
                reliability from project start to handover.
              </p>
            </div>

            <div className="space-y-4 rounded-3xl border border-border bg-card p-8">
              <p className="text-muted-foreground leading-7">
                Our team focuses on safe installation, commissioning,
                maintenance, and compliance to keep your operations secure and
                efficient.
              </p>
              <Link
                href="/safety"
                className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:bg-primary/90"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

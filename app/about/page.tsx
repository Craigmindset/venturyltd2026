import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const whyUsCards = [
  {
    title: "Deep Oil & Gas Context",
    description:
      "We understand the operating pressures, compliance demands, and uptime priorities that shape oil and gas projects in the field.",
  },
  {
    title: "Practical Automation Delivery",
    description:
      "Our automation services focus on controls, commissioning, and dependable plant performance instead of theoretical design alone.",
  },
  {
    title: "Responsive Human Resources Support",
    description:
      "We help clients source capable technical talent and operational support teams that fit project timelines and site realities.",
  },
  {
    title: "Reliable Electrical Engineering",
    description:
      "From installation planning to system maintenance, our electrical engineering support is structured for safe and stable execution.",
  },
  {
    title: "Safety-Led Project Culture",
    description:
      "Every service line is guided by disciplined safety practices that reduce risk while protecting personnel, assets, and operations.",
  },
  {
    title: "One Partner Across Services",
    description:
      "Clients work with one team that can coordinate oil and gas support, automation, HR, and electrical services without fragmented delivery.",
  },
];

export const metadata = {
  title: "About Us | Ventuty Nigeria Limited",
  description:
    "Learn about Ventuty Nigeria Limited, our mission, vision, and why clients choose us for industrial and engineering services.",
};

export default function AboutPage() {
  return (
    <main className="bg-background text-foreground">
      <Navbar />

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,_rgba(34,162,87,0.18),transparent_58%),linear-gradient(180deg,_#090909,_#111111)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              About Us
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl">
              Built to support industrial operations with dependable service,
              technical depth, and a strong safety culture.
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Ventuty Nigeria Limited delivers practical engineering and support
              solutions across oil and gas, automation, human resources, and
              electrical services for clients that need execution they can rely
              on.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="flex min-h-[420px] items-center justify-center rounded-[2rem] border border-dashed border-border bg-card text-sm font-medium uppercase tracking-[0.3em] text-muted-foreground">
            Image Placeholder
          </div>

          <div className="rounded-[2rem] border border-border bg-card p-8 shadow-sm sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              Company Profile
            </p>
            <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">
              Ventury Limited
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground">
              Ventury Limited is committed to delivering service quality that
              helps industrial clients operate with more confidence. Our team
              combines field knowledge, engineering discipline, and operational
              responsiveness to support projects from planning through
              execution.
            </p>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              We work with organizations that need a partner capable of
              understanding technical requirements, safety expectations, and the
              realities of fast-moving project environments.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:bg-primary/90"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            Banner
          </p>
          <h2 className="mt-4 text-4xl font-bold text-foreground sm:text-5xl">
            Safety is our passion
          </h2>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <article className="rounded-[2rem] border border-border bg-card p-8 shadow-sm sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              Mission
            </p>
            <h2 className="mt-4 text-3xl font-bold text-foreground">
              Deliver dependable support that helps clients operate safely and efficiently.
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground">
              Our mission is to provide industrial, automation, human resources,
              and electrical engineering services that solve real operational
              problems with practical expertise, responsive service, and a clear
              focus on safety.
            </p>
          </article>

          <article className="rounded-[2rem] border border-border bg-card p-8 shadow-sm sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              Vision
            </p>
            <h2 className="mt-4 text-3xl font-bold text-foreground">
              Be the trusted partner for integrated engineering and support services.
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground">
              Our vision is to become the preferred service company for clients
              who need technical competence, strong delivery standards, and a
              long-term partner across critical operational and project needs.
            </p>
          </article>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            Why Us
          </p>
          <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">
            Why clients choose Ventury Limited across essential service areas.
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            Our value comes from combining technical knowledge with practical
            delivery across oil and gas service, automation service, human
            resources service, and electrical engineering service.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {whyUsCards.map((card) => (
            <article
              key={card.title}
              className="rounded-[1.75rem] border border-border bg-card p-6 shadow-sm"
            >
              <h3 className="text-xl font-semibold text-foreground">
                {card.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
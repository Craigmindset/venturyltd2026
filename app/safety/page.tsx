import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata = {
  title: "Safety | Ventuty Nigeria Limited",
  description:
    "Discover Ventuty Nigeria’s safety engineering services for instrument reliability, process safety, and hazard protection.",
};

const safetyHighlights = [
  {
    title: "Safety Systems Design",
    description:
      "Engineering and implementation of fire & gas, safety instrumented systems, and emergency shutdown systems to protect people, assets, and the environment.",
  },
  {
    title: "Project Commissioning",
    description:
      "Complete loop checking, functional testing, and system validation to confirm safe operation before handover.",
  },
  {
    title: "Maintenance & Support",
    description:
      "Ongoing preventive and corrective maintenance to keep safety instrumentation accurate and dependable throughout the lifecycle.",
  },
];

export default function SafetyPage() {
  return (
    <main className="bg-background text-foreground">
      <Navbar />
      <section className="bg-[linear-gradient(180deg,_rgba(34,162,87,0.16),transparent_55%)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            Safety Services
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl">
            Industrial safety solutions that protect people and plant
            performance.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            From hazardous area instruments to system-wide testing and
            maintenance, Ventuty helps you manage risk while keeping processes
            efficient and reliable.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {safetyHighlights.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-border bg-card p-8 shadow-sm"
            >
              <h2 className="text-2xl font-semibold text-foreground">
                {item.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            Build safer operations with expert instrumentation and system
            testing.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            We deliver robust safety services that reduce downtime, protect
            people, and support compliance at every stage of your industrial
            project.
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}

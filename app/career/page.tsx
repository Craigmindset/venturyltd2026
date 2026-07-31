import Navbar from "@/components/navbar";
import CareerOpeningsSection from "@/components/career-openings-section";

export const metadata = {
  title: "Career | Ventuty Nigeria Limited",
  description:
    "Explore career opportunities at Ventuty Nigeria across instrumentation, automation, and industrial safety.",
};

export default function CareerPage() {
  return (
    <main className="bg-background text-foreground">
      <Navbar />

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,_rgba(34,162,87,0.18),transparent_58%),linear-gradient(180deg,_#090909,_#111111)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              Career
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl">
              Build your career with a team focused on precision, safety, and
              dependable execution.
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Ventuty Nigeria works on industrial instrumentation, automation,
              and safety projects that demand technical discipline and practical
              field experience. Join us to help deliver reliable solutions for
              critical operations.
            </p>
          </div>
        </div>
      </section>

      <CareerOpeningsSection />
    </main>
  );
}
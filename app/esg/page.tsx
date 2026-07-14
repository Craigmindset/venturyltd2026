import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata = {
  title: "ESG | Ventuty Nigeria Limited",
  description:
    "Explore Ventuty Nigeria’s ESG efforts for responsible environmental, social, and governance performance.",
};

const esgItems = [
  {
    title: "Environmental Stewardship",
    description:
      "Design and deliver safer automation solutions that reduce energy use, emissions, and waste while helping clients meet sustainability targets.",
  },
  {
    title: "Social Responsibility",
    description:
      "Support local communities by promoting safer industrial systems, training workers, and maintaining high standards for workplace health and safety.",
  },
  {
    title: "Governance Excellence",
    description:
      "Operate with clear accountability, ethical engineering practices, and a commitment to compliance across every project.",
  },
];

export default function ESGPage() {
  return (
    <main className="bg-background text-foreground">
      <Navbar />
      <section className="bg-[linear-gradient(180deg,_rgba(34,162,87,0.2),transparent_60%)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            ESG at Ventuty
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl">
            Responsible engineering that delivers sustainable and inclusive
            outcomes.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            Our ESG approach combines environmental care, social impact, and
            strong governance so every automation and safety solution supports
            long-term resilience and community value.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {esgItems.map((item) => (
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
            Partner with a team that delivers safe, sustainable, and compliant
            systems.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            Ventuty’s ESG framework guides project planning, execution, and
            handover so your industrial operations are reliable, responsible,
            and ready for tomorrow.
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}

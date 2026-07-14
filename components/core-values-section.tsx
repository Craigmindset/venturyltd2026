import { Target, Lightbulb, Heart } from "lucide-react";

export default function CoreValuesSection() {
  return (
    <section id="values" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            <span className="text-primary">Core Values</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Principles that guide our commitment to excellence
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Mission */}
          <div className="flex flex-col items-center lg:items-start">
            <div className="mb-6 flex items-center gap-4">
              <div className="p-4 bg-primary/10 rounded-full border border-primary/30 inline-flex items-center justify-center">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-0">
                Our Mission
              </h3>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed text-center lg:text-left">
              To provide world-class safety and automation solutions that
              empower businesses to operate efficiently, safely, and
              sustainably. We are committed to protecting lives, reducing risks,
              and driving innovation in our industry.
            </p>
            <div className="mt-8 p-6 bg-card rounded-lg border border-border w-full">
              <p className="text-foreground italic">
                "Safety is not negotiable. Excellence is our standard.
                Innovation is our path."
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className="flex flex-col items-center lg:items-start">
            <div className="mb-6 flex items-center gap-4">
              <div className="p-4 bg-primary/10 rounded-full border border-primary/30 inline-flex items-center justify-center">
                <Lightbulb className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-0">
                Our Vision
              </h3>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed text-center lg:text-left">
              To be the leading provider of integrated safety and automation
              solutions across West Africa, recognized for our innovation,
              reliability, and positive impact on workplace safety and
              operational efficiency.
            </p>
            <div className="mt-8 p-6 bg-card rounded-lg border border-border w-full">
              <p className="text-foreground italic">
                "Creating safer, smarter workplaces for a brighter future."
              </p>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {[
            {
              icon: Heart,
              title: "Integrity",
              desc: "Honest and ethical in all dealings",
            },
            {
              icon: Target,
              title: "Excellence",
              desc: "Commitment to superior quality",
            },
            {
              icon: Lightbulb,
              title: "Innovation",
              desc: "Continuous improvement and progress",
            },
          ].map((value, index) => {
            const IconComponent = value.icon;
            return (
              <div
                key={index}
                className="p-6 bg-card rounded-lg border border-border text-center"
              >
                <IconComponent className="w-8 h-8 text-primary mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-foreground mb-2">
                  {value.title}
                </h4>
                <p className="text-muted-foreground text-sm">{value.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

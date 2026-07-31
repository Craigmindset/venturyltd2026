"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { careerOpenings, type CareerOpening } from "@/lib/careers";

export default function CareerOpeningsSection() {
  const [selectedOpening, setSelectedOpening] = useState<CareerOpening | null>(
    null,
  );

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            Job Openings
          </p>
          <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">
            Join the team building safer, smarter industrial operations.
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            Explore current opportunities at Ventuty Nigeria and apply for the
            role that matches your engineering, safety, or automation expertise.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
          {careerOpenings.map((opening) => (
            <article
              key={opening.id}
              className="rounded-3xl border border-border bg-card p-6 shadow-sm"
            >
              <div className="flex h-52 items-center justify-center rounded-3xl border border-dashed border-border bg-background text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Image Placeholder
              </div>

              <h3 className="mt-6 text-2xl font-semibold text-foreground">
                {opening.title}
              </h3>

              <div className="mt-4">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                  Qualification
                </p>
                <ul className="mt-3 space-y-3 text-sm leading-7 text-muted-foreground">
                  {opening.qualifications.map((qualification) => (
                    <li key={qualification}>{qualification}</li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => setSelectedOpening(opening)}
                className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:bg-primary/90"
              >
                Apply
              </button>
            </article>
          ))}
        </div>
      </section>

      {selectedOpening && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-background/95 px-4 py-8 backdrop-blur-sm sm:px-6 lg:px-8">
          <div className="mx-auto flex min-h-full max-w-5xl items-center justify-center">
            <div className="w-full rounded-[2rem] border border-border bg-card p-8 shadow-2xl sm:p-10">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
                    Application Details
                  </p>
                  <h3 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">
                    {selectedOpening.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedOpening(null)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition hover:border-primary hover:text-primary"
                  aria-label="Close job details"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_0.9fr]">
                <div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                      Job Description
                    </p>
                    <p className="mt-3 text-base leading-8 text-muted-foreground">
                      {selectedOpening.description}
                    </p>
                  </div>

                  <div className="mt-8">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                      Job Qualification
                    </p>
                    <ul className="mt-3 space-y-3 text-base leading-8 text-muted-foreground">
                      {selectedOpening.qualifications.map((qualification) => (
                        <li key={qualification}>{qualification}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-3xl border border-border bg-background p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                    Closing Date
                  </p>
                  <p className="mt-3 text-xl font-semibold text-foreground">
                    {selectedOpening.closingDate}
                  </p>
                  <p className="mt-6 text-sm leading-7 text-muted-foreground">
                    Send your application and supporting documents to our hiring
                    team before the closing date.
                  </p>

                  <a
                    href={`mailto:venturynigeria@gmail.com?subject=${encodeURIComponent(`Application for ${selectedOpening.title}`)}`}
                    className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:bg-primary/90"
                  >
                    Apply Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
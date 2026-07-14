import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata = {
  title: "Contact | Ventuty Nigeria Limited",
  description:
    "Get in touch with Ventuty Nigeria for instrumentation, control, safety, and automation services.",
};

export default function ContactPage() {
  return (
    <main className="bg-background text-foreground">
      <Navbar />
      <section className="bg-[linear-gradient(180deg,_rgba(34,162,87,0.16),transparent_55%)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            Contact Us
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl">
            Talk to Ventuty’s instrumentation and safety experts.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            Whether you need a quote, technical guidance, or on-site support,
            our team is ready to assist with your next industrial project.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-foreground">
              Reach our team
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Share your project requirements and we will connect you with the
              right Ventuty experts for instrumentation, control, safety, and
              automation services.
            </p>
            <dl className="mt-8 space-y-6 text-sm text-muted-foreground">
              <div>
                <dt className="font-semibold text-foreground">Phone</dt>
                <dd className="mt-2">+234 806 816 9899</dd>
                <dd>+234 913 230 5673</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Email</dt>
                <dd className="mt-2">venturynigeria@gmail.com</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Location</dt>
                <dd className="mt-2">
                  12, Ogbunanali Street, Garrison, Port Harcourt, Nigeria
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-3xl border border-border bg-card p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-foreground">
              Send a message
            </h2>
            <form className="mt-8 space-y-6">
              <div>
                <label
                  className="block text-sm font-medium text-foreground"
                  htmlFor="name"
                >
                  Full name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium text-foreground"
                  htmlFor="email"
                >
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium text-foreground"
                  htmlFor="message"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell us about your requirements"
                  className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:bg-primary/90"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

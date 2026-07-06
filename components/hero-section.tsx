export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-card to-background overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Excellence in <span className="text-primary">Safety</span> & <span className="text-primary">Automation</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Ventuty Nigeria Limited is your trusted partner for comprehensive safety solutions and advanced automation services. We empower businesses to operate safely and efficiently.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-opacity-90 transition-all">
                Get Started
              </button>
              <button className="px-8 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Side - Image Placeholder */}
          <div className="flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-md">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl border border-primary/30" />
              <div className="absolute inset-4 flex items-center justify-center text-muted-foreground text-sm font-medium">
                Hero Image Placeholder
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

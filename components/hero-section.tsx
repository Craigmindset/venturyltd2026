export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: "url('/hero.jpg')" }}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text */}
          <div className="space-y-8 ">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold text-foreground leading-tight">
                Your Precision Control &{" "}
                <span className="text-primary">Automation Company</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                We don’t just supply hardware; we engineer peace of mind. From
                design and PLC programming to on-site calibration and emergency
                shutdown systems, we handle your entire process lifecycle. By
                bridging the gap between field devices and the control room, we
                ensure your facility runs safely, accurately, and without costly
                interruptions
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-3 bg-white text-primary-foreground rounded-lg font-semibold hover:bg-opacity-90 transition-all">
                Request a Quote
              </button>
              <button className="px-8 py-3 border border-primary text-white rounded-lg font-semibold hover:bg-primary/10 transition-all">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Side - Image Placeholder */}
        </div>
      </div>
    </section>
  );
}

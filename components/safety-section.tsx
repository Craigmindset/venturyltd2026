import { Shield, CheckCircle } from 'lucide-react'

export default function SafetySection() {
  const safetyPoints = [
    { title: 'Risk Assessment', description: 'Comprehensive evaluation of workplace hazards' },
    { title: 'Safety Training', description: 'Professional training programs for all staff' },
    { title: 'Compliance', description: 'Full adherence to international safety standards' },
    { title: 'Monitoring', description: '24/7 safety monitoring and incident prevention' },
    { title: 'Documentation', description: 'Detailed safety records and compliance reports' },
    { title: 'Emergency Response', description: 'Rapid response protocols for emergencies' },
  ]

  return (
    <section id="safety" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our <span className="text-primary">Safety Solutions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We provide comprehensive safety solutions designed to protect your workforce and operations
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-md">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl border border-primary/30" />
              <div className="absolute inset-4 flex items-center justify-center text-muted-foreground text-sm font-medium">
                Safety Image Placeholder
              </div>
            </div>
          </div>

          {/* Right - Safety List */}
          <div className="space-y-6">
            {safetyPoints.map((point, index) => (
              <div key={index} className="flex gap-4 p-4 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors">
                <div className="flex-shrink-0">
                  <Shield className="w-6 h-6 text-primary mt-1" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">{point.title}</h3>
                  <p className="text-muted-foreground text-sm">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {[
            { number: '100%', label: 'Safety Compliance' },
            { number: '24/7', label: 'Monitoring & Support' },
            { number: '500+', label: 'Clients Protected' },
          ].map((benefit, index) => (
            <div key={index} className="text-center p-8 bg-card rounded-lg border border-border">
              <div className="text-4xl font-bold text-primary mb-2">{benefit.number}</div>
              <div className="text-muted-foreground">{benefit.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

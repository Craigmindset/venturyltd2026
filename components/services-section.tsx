import { Zap, Lock, Users } from 'lucide-react'

export default function ServicesSection() {
  const services = [
    {
      icon: Zap,
      title: 'Industrial Automation',
      description: 'Advanced automation solutions for manufacturing and industrial processes',
    },
    {
      icon: Lock,
      title: 'Safety Systems',
      description: 'Comprehensive safety management systems and protocols',
    },
    {
      icon: Users,
      title: 'Training & Consultation',
      description: 'Expert training programs and professional consultation services',
    },
    {
      icon: Zap,
      title: 'Process Optimization',
      description: 'Streamline operations and improve efficiency with modern technology',
    },
    {
      icon: Lock,
      title: 'Risk Management',
      description: 'Identify and mitigate risks in your workplace environment',
    },
    {
      icon: Users,
      title: 'Support Services',
      description: '24/7 technical support and maintenance for all systems',
    },
  ]

  return (
    <section id="services" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solutions tailored to meet your business needs
          </p>
        </div>

        {/* Services Grid - 3 per row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <div
                key={index}
                className="group p-8 bg-background rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                {/* Image Placeholder */}
                <div className="mb-6 h-40 bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg border border-primary/30 flex items-center justify-center text-muted-foreground text-sm">
                  Card Image
                </div>

                {/* Icon */}
                <IconComponent className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />

                {/* Title */}
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                {/* Hover Button */}
                <button className="mt-6 text-primary font-semibold hover:text-primary/80 transition-colors inline-flex items-center gap-2">
                  Learn More →
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

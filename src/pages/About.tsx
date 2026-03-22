import PageLayout from "@/components/PageLayout";
import { Section, FadeIn } from "@/components/ui-sections";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const timeline = [
  { year: "2019", title: "Founded as a Software Firm", description: "Spear Technologies began building custom software for small businesses across Africa." },
  { year: "2020", title: "Expanded to Automation", description: "Recognized the need for operational automation, we added CRM and workflow systems to our portfolio." },
  { year: "2022", title: "AI Integration", description: "Integrated AI agents and intelligent assistants into our platform offerings." },
  { year: "2023", title: "Infrastructure Company", description: "Evolved into a full-stack digital infrastructure company — building foundational systems, not just features." },
  { year: "2025", title: "Scaling Impact", description: "Now serving organizations across education, real estate, NGOs, and professional services with enterprise-grade infrastructure." },
];

const About = () => (
  <PageLayout>
    <section className="pt-20 pb-16 md:pt-28 md:pb-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl">
          <FadeIn>
            <span className="text-xs font-mono tracking-widest text-accent uppercase mb-4 block">About</span>
          </FadeIn>
          <FadeIn delay={0.05}>
            <h1 className="text-4xl md:text-5xl font-semibold text-foreground mb-6">
              We don't build features; we build foundations.
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Spear Technologies began as a software development firm. Over time, we evolved into a digital infrastructure and AI systems company focused on building foundational systems for African businesses.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>

    {/* Philosophy */}
    <Section surface>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <FadeIn>
          <div>
            <span className="text-xs font-mono tracking-widest text-accent uppercase mb-4 block">Philosophy</span>
            <h2 className="text-3xl font-semibold text-foreground mb-6">A Long-Term Technology Partner</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We position ourselves as a long-term technology partner — not a vendor. Every system we build is designed to grow with your organization, adapt to changing requirements, and serve as operational infrastructure for years to come.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our approach is strategic, forward-looking, and thoughtful. We invest time in understanding your operations before writing a single line of code, ensuring every system we deliver is architecturally sound and operationally impactful.
            </p>
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="space-y-6">
            {[
              { title: "Structure Over Speed", desc: "We prioritize architectural integrity over rapid feature shipping." },
              { title: "Integration Over Isolation", desc: "Every system connects to create unified operational visibility." },
              { title: "Intelligence Over Automation", desc: "We build systems that learn and adapt, not just execute." },
            ].map((item) => (
              <div key={item.title} className="p-6 rounded-lg bg-card shadow-card">
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </Section>

    {/* Timeline */}
    <Section>
      <FadeIn>
        <span className="text-xs font-mono tracking-widest text-accent uppercase mb-4 block">The Evolution</span>
        <h2 className="text-3xl font-semibold text-foreground mb-16">From Software Firm to Infrastructure Company</h2>
      </FadeIn>
      
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" />
        
        {timeline.map((item, i) => (
          <FadeIn key={item.year} delay={i * 0.1}>
            <div className={`relative flex items-start gap-8 mb-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              <div className={`hidden md:block md:w-1/2 ${i % 2 === 0 ? 'text-right pr-12' : 'text-left pl-12'}`}>
                <div className="text-2xl font-mono font-medium text-foreground">{item.year}</div>
                <h3 className="text-lg font-semibold text-foreground mt-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{item.description}</p>
              </div>
              
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent border-2 border-background z-10" />
              
              {/* Mobile content */}
              <div className="md:hidden pl-12">
                <div className="text-xl font-mono font-medium text-foreground">{item.year}</div>
                <h3 className="text-lg font-semibold text-foreground mt-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{item.description}</p>
              </div>
              
              <div className="hidden md:block md:w-1/2" />
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>

    <Section surface>
      <FadeIn>
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-semibold text-foreground mb-4">Let's build your foundation.</h2>
          <p className="text-muted-foreground mb-8">We're ready to understand your operations and design infrastructure that scales.</p>
          <Link to="/contact" className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-foreground transition-all duration-300 hover:shadow-lg gap-2">
            Book a Strategy Session <ArrowRight size={16} />
          </Link>
        </div>
      </FadeIn>
    </Section>
  </PageLayout>
);

export default About;

import { GraduationCap, Building, Heart, ShoppingCart, Briefcase } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import { Section, FadeIn, SectionHeader } from "@/components/ui-sections";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const industries = [
  {
    icon: GraduationCap,
    name: "Education",
    headline: "Modernizing Learning Infrastructure",
    description: "From student management to automated reporting, we help educational institutions digitize operations and improve stakeholder visibility.",
    capabilities: ["Student & Staff Portals", "Automated Attendance & Grading", "Fee Management Systems", "Performance Analytics Dashboards"],
    metric: { value: "60%", label: "Reduction in admin workload" },
  },
  {
    icon: Building,
    name: "Real Estate",
    headline: "Clarity Across the Property Lifecycle",
    description: "In real estate, clarity is the currency. We automate the lease-to-ledger pipeline and give property managers real-time visibility.",
    capabilities: ["Property Management Platforms", "Tenant CRM & Communication", "Automated Lease Processing", "Revenue & Occupancy Dashboards"],
    metric: { value: "3x", label: "Faster lease processing" },
  },
  {
    icon: Heart,
    name: "NGOs",
    headline: "Operational Transparency at Scale",
    description: "We help non-profits and development organizations build systems for program tracking, donor reporting, and field operations management.",
    capabilities: ["Program Management Portals", "Donor & Grant Tracking", "Automated Impact Reports", "Field Data Collection Systems"],
    metric: { value: "85%", label: "Faster report generation" },
  },
  {
    icon: ShoppingCart,
    name: "Retail & E-commerce",
    headline: "Integrated Commerce Infrastructure",
    description: "We build unified retail systems that connect inventory, sales, and customer data across physical and digital channels.",
    capabilities: ["E-commerce Platforms", "Inventory & Order Management", "Customer Analytics", "Multi-channel Sales Automation"],
    metric: { value: "40%", label: "Increase in operational efficiency" },
  },
  {
    icon: Briefcase,
    name: "Professional Services",
    headline: "Scaling Service Delivery",
    description: "For consulting firms, legal practices, and agencies — we build systems that automate client management, billing, and project delivery.",
    capabilities: ["Client Management Portals", "Automated Billing & Invoicing", "Project Tracking Systems", "Performance & Utilization Dashboards"],
    metric: { value: "50%", label: "Less time on admin tasks" },
  },
];

const Industries = () => (
  <PageLayout>
    <section className="pt-20 pb-16 md:pt-28 md:pb-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl">
          <FadeIn>
            <span className="text-xs font-mono tracking-widest text-accent uppercase mb-4 block">Industries</span>
          </FadeIn>
          <FadeIn delay={0.05}>
            <h1 className="text-4xl md:text-5xl font-semibold text-foreground mb-6">
              Built for African Sectors
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We understand the operational realities of key African industries and build infrastructure designed for their specific challenges.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>

    {industries.map((industry, i) => (
      <Section key={industry.name} surface={i % 2 === 0}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <industry.icon size={24} className="text-accent" />
                <span className="text-xs font-mono tracking-widest text-accent uppercase">{industry.name}</span>
              </div>
              <h2 className="text-3xl font-semibold text-foreground mb-4">{industry.headline}</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">{industry.description}</p>
              
              <div className="bg-card rounded-lg p-6 shadow-card mb-6">
                <div className="text-3xl font-mono font-medium text-foreground">{industry.metric.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{industry.metric.label}</div>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="space-y-4">
              {industry.capabilities.map((cap) => (
                <div key={cap} className="flex items-center gap-3 p-4 rounded-lg bg-card shadow-card">
                  <div className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  <span className="text-sm font-medium text-foreground">{cap}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </Section>
    ))}

    <Section>
      <FadeIn>
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-semibold text-foreground mb-4">Don't see your industry?</h2>
          <p className="text-muted-foreground mb-8">Our infrastructure approach adapts to any sector. Let's discuss your specific operational challenges.</p>
          <Link to="/contact" className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-foreground transition-all duration-300 hover:shadow-lg gap-2">
            Book a Strategy Session <ArrowRight size={16} />
          </Link>
        </div>
      </FadeIn>
    </Section>
  </PageLayout>
);

export default Industries;

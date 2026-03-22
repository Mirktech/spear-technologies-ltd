import PageLayout from "@/components/PageLayout";
import { Section, FadeIn, SectionHeader } from "@/components/ui-sections";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const caseStudies = [
  {
    client: "National Education Provider",
    industry: "Education",
    challenge: "Managing 15,000+ student records across 12 campuses with manual spreadsheets, leading to data inconsistencies, delayed reporting, and 40+ hours per week spent on administrative tasks.",
    solution: "Deployed a unified student management portal with automated enrollment, attendance tracking, fee management, and real-time performance dashboards for campus administrators.",
    result: "From 40 hours of manual reporting to 3 minutes of automated intelligence. 60% reduction in administrative overhead across all campuses.",
    stack: ["React", "Node.js", "PostgreSQL", "Custom AI Agents", "Automated Reporting"],
    metrics: [
      { value: "40hrs → 3min", label: "Report Generation" },
      { value: "60%", label: "Admin Reduction" },
      { value: "99.9%", label: "System Uptime" },
    ],
  },
  {
    client: "Pan-African Real Estate Group",
    industry: "Real Estate",
    challenge: "Property portfolio of 200+ units managed through disconnected tools — separate systems for leasing, maintenance, tenant communication, and financial reporting with no unified view.",
    solution: "Built an integrated property management platform with tenant CRM, automated lease processing, maintenance ticketing, and revenue analytics dashboards with real-time occupancy tracking.",
    result: "Unified 5 separate tools into one platform. Lease processing time reduced from 2 weeks to 2 days. Management now operates with complete portfolio visibility.",
    stack: ["Next.js", "Python", "AI Automation", "WhatsApp Integration", "BI Dashboards"],
    metrics: [
      { value: "5 → 1", label: "Tools Consolidated" },
      { value: "3x", label: "Faster Leasing" },
      { value: "200+", label: "Units Managed" },
    ],
  },
  {
    client: "Regional NGO Network",
    industry: "Non-Profit",
    challenge: "A network of 8 NGOs sharing grant funding but lacking unified program tracking, leading to duplicate reporting, missed deadlines, and difficulty demonstrating collective impact to donors.",
    solution: "Designed a shared program management platform with grant tracking, automated impact reporting, field data collection via mobile, and donor-facing dashboards.",
    result: "Grant reporting time reduced by 85%. Donor satisfaction scores increased significantly. The platform now manages $2M+ in annual program funding.",
    stack: ["React", "Supabase", "Mobile PWA", "Automated Reports", "Data Visualization"],
    metrics: [
      { value: "85%", label: "Faster Reporting" },
      { value: "$2M+", label: "Funding Managed" },
      { value: "8", label: "Organizations Unified" },
    ],
  },
];

const CaseStudies = () => (
  <PageLayout>
    <section className="pt-20 pb-16 md:pt-28 md:pb-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl">
          <FadeIn>
            <span className="text-xs font-mono tracking-widest text-accent uppercase mb-4 block">Case Studies</span>
          </FadeIn>
          <FadeIn delay={0.05}>
            <h1 className="text-4xl md:text-5xl font-semibold text-foreground mb-6">The Proof</h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Measurable impact across industries. Here's how we've helped organizations modernize their operations.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>

    {caseStudies.map((study, i) => (
      <Section key={study.client} surface={i % 2 === 0}>
        <FadeIn>
          <div className="rounded-lg bg-card shadow-card overflow-hidden">
            {/* Header */}
            <div className="p-8 border-b border-border">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <span className="text-xs font-mono tracking-widest text-accent uppercase">{study.industry}</span>
                  <h2 className="text-2xl font-semibold text-foreground mt-2">{study.client}</h2>
                </div>
                <div className="flex gap-6">
                  {study.metrics.map((m) => (
                    <div key={m.label} className="text-right">
                      <div className="text-xl font-mono font-medium text-foreground">{m.value}</div>
                      <div className="text-xs text-muted-foreground">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">Challenge</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{study.challenge}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">Infrastructure</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{study.solution}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">Result</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{study.result}</p>
              </div>
            </div>

            {/* Stack */}
            <div className="px-8 pb-8">
              <div className="flex flex-wrap gap-2">
                {study.stack.map((tech) => (
                  <span key={tech} className="px-3 py-1 rounded-md bg-surface text-xs font-mono text-muted-foreground">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </Section>
    ))}

    <Section>
      <FadeIn>
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-semibold text-foreground mb-4">Ready to build your case study?</h2>
          <p className="text-muted-foreground mb-8">Let's discuss how we can design infrastructure that delivers measurable operational impact.</p>
          <Link to="/contact" className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-foreground transition-all duration-300 hover:shadow-lg gap-2">
            Book a Strategy Session <ArrowRight size={16} />
          </Link>
        </div>
      </FadeIn>
    </Section>
  </PageLayout>
);

export default CaseStudies;

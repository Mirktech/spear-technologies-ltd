import { Link } from "react-router-dom";
import { ArrowRight, Code, Smartphone, Building2, FileText, Shield, Bot, Settings, Workflow, MessageSquare, LayoutDashboard, BarChart3, FileBarChart, Activity, TrendingUp, Search } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import { Section, FadeIn, SectionHeader, InfraCard } from "@/components/ui-sections";
import EngagementModels from "@/components/EngagementModels";

const solutions = [
  {
    id: "software",
    label: "Pillar 01",
    title: "Intelligent Software Development",
    description: "We build custom software platforms designed for operational durability — not just feature delivery.",
    items: [
      { icon: Code, title: "Web Applications", desc: "Scalable, secure web platforms built for high-demand environments." },
      { icon: Smartphone, title: "Mobile Applications", desc: "Native and cross-platform apps with offline-first architecture." },
      { icon: Building2, title: "Institutional Portals", desc: "Multi-role portals for schools, hospitals, and government institutions." },
      { icon: FileText, title: "Custom CMS Systems", desc: "Content management tailored to your editorial and operational workflows." },
      { icon: Shield, title: "Secure Architecture", desc: "Enterprise-grade security, authentication, and compliance baked in." },
    ],
  },
  {
    id: "ai",
    label: "Pillar 02",
    title: "AI & Automation Infrastructure",
    description: "We design intelligent systems that automate repetitive work, enhance customer engagement, and streamline operations.",
    items: [
      { icon: Bot, title: "AI Customer Assistants", desc: "Conversational agents that handle inquiries, bookings, and support 24/7." },
      { icon: Settings, title: "CRM Architecture", desc: "Custom CRM systems designed around your sales and service workflows." },
      { icon: Workflow, title: "Workflow Automation", desc: "End-to-end process automation from intake to fulfillment." },
      { icon: MessageSquare, title: "WhatsApp Automation", desc: "Automated messaging, notifications, and customer engagement via WhatsApp." },
      { icon: LayoutDashboard, title: "Operations Dashboards", desc: "Real-time visibility into sales, operations, and team performance." },
    ],
  },
  {
    id: "data",
    label: "Pillar 03",
    title: "Data & Strategic Intelligence",
    description: "We turn raw data into operational clarity — with dashboards, automated reports, and predictive analytics.",
    items: [
      { icon: BarChart3, title: "BI Dashboards", desc: "Interactive dashboards for executive decision-making and team alignment." },
      { icon: FileBarChart, title: "Automated Reporting", desc: "Scheduled reports that eliminate manual data compilation." },
      { icon: Activity, title: "Performance Monitoring", desc: "Real-time system and operational health tracking." },
      { icon: TrendingUp, title: "Forecasting & Analytics", desc: "Predictive models for revenue, demand, and resource planning." },
      { icon: Search, title: "Market Research", desc: "Data-driven feasibility studies and competitive analysis." },
    ],
  },
];

const Solutions = () => (
  <PageLayout>
    {/* Hero */}
    <section className="pt-20 pb-16 md:pt-28 md:pb-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl">
          <FadeIn>
            <span className="text-xs font-mono tracking-widest text-accent uppercase mb-4 block">Solutions</span>
          </FadeIn>
          <FadeIn delay={0.05}>
            <h1 className="text-4xl md:text-5xl font-semibold text-foreground mb-6">
              Infrastructure for Every Layer of Your Operations
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From custom software to AI automation and data intelligence — we build the foundational systems your business needs to scale.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>

    {/* Solution Sections */}
    {solutions.map((solution, si) => (
      <Section key={solution.id} surface={si % 2 === 1} id={solution.id}>
        <SectionHeader label={solution.label} title={solution.title} description={solution.description} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solution.items.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.05}>
              <div className="rounded-lg bg-card p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 h-full">
                <item.icon size={20} className="text-accent mb-4" />
                <h3 className="text-base font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>
    ))}

    <EngagementModels />
  </PageLayout>
);

export default Solutions;

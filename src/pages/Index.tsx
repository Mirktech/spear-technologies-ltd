import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, AlertTriangle, CheckCircle2, GraduationCap, Building, Heart, ShoppingCart, Briefcase, Code, Bot, BarChart3 } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import { Section, FadeIn, SectionHeader, InfraCard } from "@/components/ui-sections";
import EngagementModels from "@/components/EngagementModels";

const Hero = () => (
  <section className="relative overflow-hidden bg-background pt-20 pb-24 md:pt-32 md:pb-32">
    {/* Subtle grid background */}
    <div className="absolute inset-0 opacity-[0.03]" style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='M0 0h60v60H0z'/%3E%3Cpath d='M60 0v60H0' stroke='%230F172A' stroke-width='0.5'/%3E%3C/g%3E%3C/svg%3E")`,
    }} />
    {/* Scroll progress line */}
    <div className="absolute left-8 top-0 bottom-0 w-px bg-foreground/5 hidden xl:block" />
    
    <div className="container mx-auto px-6 relative">
      <div className="max-w-3xl">
        <FadeIn>
          <span className="inline-block text-xs font-mono tracking-widest text-accent uppercase mb-6">
            Digital Infrastructure & AI Systems
          </span>
        </FadeIn>
        <FadeIn delay={0.05}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground leading-[1.1] mb-6">
            Building Intelligent Software & AI Infrastructure for African Businesses
          </h1>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl text-wrap-pretty">
            We design scalable software platforms, automation systems, and data intelligence infrastructure that help organizations operate smarter and grow sustainably.
          </p>
        </FadeIn>
        <FadeIn delay={0.15}>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 py-3.5 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-foreground transition-all duration-300 hover:shadow-lg gap-2"
            >
              Book a Strategy Session
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/solutions"
              className="inline-flex items-center justify-center px-6 py-3.5 border border-border text-foreground text-sm font-medium rounded-lg hover:bg-surface transition-all duration-300 gap-2"
            >
              Explore Our Solutions
            </Link>
          </div>
        </FadeIn>

        {/* Metrics */}
        <FadeIn delay={0.2}>
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg">
            {[
              { metric: "50+", label: "Systems Deployed" },
              { metric: "99.9%", label: "Uptime" },
              { metric: "<200ms", label: "Avg. Latency" },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-2xl font-mono font-medium text-foreground">{item.metric}</div>
                <div className="text-xs text-muted-foreground mt-1">{item.label}</div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  </section>
);

const ProblemSection = () => (
  <Section surface>
    <SectionHeader
      label="The Challenge"
      title="The Operational Problem"
      description="Many African businesses are scaling on fragmented foundations — leading to inefficiency, lost revenue, and operational blind spots."
    />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <FadeIn>
        <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-8">
          <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
            <AlertTriangle size={18} className="text-destructive" />
            The Friction
          </h3>
          <ul className="space-y-4">
            {["Manual processes that don't scale", "Fragmented tools with no integration", "Poor data visibility across departments", "Inefficient workflows draining resources"].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                <div className="w-1.5 h-1.5 rounded-full bg-destructive mt-1.5 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>
      <FadeIn delay={0.1}>
        <div className="rounded-lg border border-accent/20 bg-accent/5 p-8">
          <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
            <CheckCircle2 size={18} className="text-accent" />
            The Spear Solution
          </h3>
          <ul className="space-y-4">
            {["Automated systems that scale with growth", "Integrated platforms with unified data", "Real-time dashboards and reporting", "AI-driven workflow optimization"].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>
    </div>
  </Section>
);

const pillars = [
  {
    icon: Code,
    label: "Pillar 01",
    title: "Intelligent Software Development",
    description: "Custom platforms, mobile apps, institutional portals, and CMS systems built for operational excellence.",
    items: ["Custom Web Platforms", "Mobile Applications", "Institutional Portals", "Content Management Systems"],
  },
  {
    icon: Bot,
    label: "Pillar 02",
    title: "AI & Automation Infrastructure",
    description: "AI agents, CRM systems, workflow automation, and intelligent tools that eliminate manual overhead.",
    items: ["AI Customer Assistants", "CRM Architecture", "Workflow Automation", "WhatsApp Automation"],
  },
  {
    icon: BarChart3,
    label: "Pillar 03",
    title: "Data & Strategic Intelligence",
    description: "Business intelligence dashboards, automated reporting, and forecasting systems for data-driven decisions.",
    items: ["BI Dashboards", "Automated Reporting", "Performance Analytics", "Forecasting Systems"],
  },
];

const PillarsSection = () => (
  <Section>
    <SectionHeader
      label="Our Infrastructure"
      title="Three Pillars of Operational Intelligence"
      description="We build foundational systems across three interconnected domains — software, automation, and intelligence."
    />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {pillars.map((pillar, i) => (
        <InfraCard
          key={pillar.label}
          label={pillar.label}
          title={pillar.title}
          description={pillar.description}
          delay={i * 0.1}
        >
          <ul className="space-y-3 text-sm text-muted-foreground">
            {pillar.items.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </InfraCard>
      ))}
    </div>
  </Section>
);

const industries = [
  { icon: GraduationCap, name: "Education" },
  { icon: Building, name: "Real Estate" },
  { icon: Heart, name: "NGOs" },
  { icon: ShoppingCart, name: "Retail & E-commerce" },
  { icon: Briefcase, name: "Professional Services" },
];

const IndustriesSection = () => (
  <Section>
    <SectionHeader
      label="Industries"
      title="Built for African Sectors"
      description="We understand the operational realities of key African industries and build systems designed for their specific challenges."
    />
    <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
      {industries.map((ind, i) => (
        <FadeIn key={ind.name} delay={i * 0.05}>
          <Link
            to="/industries"
            className="group flex flex-col items-center gap-3 p-6 rounded-lg bg-card shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
          >
            <ind.icon size={24} className="text-accent" />
            <span className="text-sm font-medium text-foreground">{ind.name}</span>
          </Link>
        </FadeIn>
      ))}
    </div>
  </Section>
);

const FinalCTA = () => (
  <Section>
    <FadeIn>
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-mono tracking-widest text-accent uppercase mb-4 block">
          Get Started
        </span>
        <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
          Scale requires structure.
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-8">
          Let's assess your current operations and design a roadmap for intelligent infrastructure.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center px-8 py-4 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-foreground transition-all duration-300 hover:shadow-lg gap-2"
        >
          Book a Strategy Session
          <ArrowRight size={16} />
        </Link>
      </div>
    </FadeIn>
  </Section>
);

const Index = () => (
  <PageLayout>
    <Hero />
    <ProblemSection />
    <PillarsSection />
    <EngagementModels />
    <IndustriesSection />
    <FinalCTA />
  </PageLayout>
);

export default Index;

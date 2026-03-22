import { Link } from "react-router-dom";
import { Section, FadeIn, SectionHeader, InfraCard } from "./ui-sections";
import { Search, Settings, Building2 } from "lucide-react";

const tiers = [
  {
    label: "Tier 01",
    icon: Search,
    title: "AI Infrastructure Audit",
    subtitle: "Strategic Assessment",
    description:
      "A structured system assessment and operational roadmap for businesses looking to modernize.",
    items: ["Gap Analysis", "Automation Roadmap", "Technology Assessment", "Priority Mapping"],
  },
  {
    label: "Tier 02",
    icon: Settings,
    title: "SME Automation Systems",
    subtitle: "Operational Core",
    description:
      "Integrated CRM, automation architecture, dashboards, and AI assistants designed to reduce manual operations.",
    items: ["CRM Architecture", "Workflow Automation", "AI Assistants", "Analytics Dashboards"],
  },
  {
    label: "Tier 03",
    icon: Building2,
    title: "Intelligent Infrastructure Projects",
    subtitle: "Custom Architecture",
    description:
      "Custom-built platforms with AI integration, multi-department automation, and enterprise-grade system architecture.",
    items: ["Custom Platforms", "AI Integration", "Multi-dept Automation", "Enterprise Architecture"],
  },
];

const EngagementModels = () => (
  <Section surface>
    <SectionHeader
      label="How We Work"
      title="Engagement Models"
      description="Three structured tiers designed to meet you where you are — from initial assessment to full-scale infrastructure deployment."
    />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {tiers.map((tier, i) => (
        <InfraCard
          key={tier.label}
          label={tier.label}
          title={tier.title}
          description={tier.description}
          delay={i * 0.1}
        >
          <ul className="space-y-3 text-sm text-muted-foreground">
            {tier.items.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </InfraCard>
      ))}
    </div>
    <FadeIn delay={0.3}>
      <div className="mt-12 text-center">
        <Link
          to="/contact"
          className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-foreground transition-all duration-300 hover:shadow-lg"
        >
          Request a System Audit
        </Link>
      </div>
    </FadeIn>
  </Section>
);

export default EngagementModels;

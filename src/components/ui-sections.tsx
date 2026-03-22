import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  surface?: boolean;
}

const Section = ({ children, className = "", id, surface }: SectionProps) => (
  <section
    id={id}
    className={`py-24 ${surface ? "bg-surface" : "bg-background"} ${className}`}
  >
    <div className="container mx-auto px-6">{children}</div>
  </section>
);

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

const FadeIn = ({ children, delay = 0, className = "" }: FadeInProps) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay, ease: [0.2, 0, 0, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
}

const SectionHeader = ({ label, title, description }: SectionHeaderProps) => (
  <div className="max-w-2xl mb-16">
    {label && (
      <FadeIn>
        <span className="text-xs font-mono tracking-widest text-accent uppercase mb-4 block">
          {label}
        </span>
      </FadeIn>
    )}
    <FadeIn delay={0.05}>
      <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">{title}</h2>
    </FadeIn>
    {description && (
      <FadeIn delay={0.1}>
        <p className="text-muted-foreground leading-relaxed text-wrap-pretty">{description}</p>
      </FadeIn>
    )}
  </div>
);

interface InfraCardProps {
  label?: string;
  title: string;
  description: string;
  children?: ReactNode;
  delay?: number;
}

const InfraCard = ({ label, title, description, children, delay = 0 }: InfraCardProps) => (
  <FadeIn delay={delay}>
    <div className="group relative rounded-lg bg-card p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover h-full">
      {label && (
        <div className="mb-4 text-xs font-mono tracking-widest text-accent uppercase">{label}</div>
      )}
      <h3 className="text-xl font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground leading-relaxed mb-6 text-sm">{description}</p>
      {children && (
        <>
          <div className="h-px w-full bg-border mb-6" />
          {children}
        </>
      )}
    </div>
  </FadeIn>
);

export { Section, FadeIn, SectionHeader, InfraCard };

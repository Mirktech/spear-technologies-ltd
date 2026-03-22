import { useState } from "react";
import { Mail, MapPin, ArrowRight } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import { Section, FadeIn } from "@/components/ui-sections";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you! We'll be in touch within 24 hours.");
    setForm({ name: "", email: "", company: "", message: "" });
  };

  return (
    <PageLayout>
      <section className="pt-20 pb-16 md:pt-28 md:pb-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl">
            <FadeIn>
              <span className="text-xs font-mono tracking-widest text-accent uppercase mb-4 block">Contact</span>
            </FadeIn>
            <FadeIn delay={0.05}>
              <h1 className="text-4xl md:text-5xl font-semibold text-foreground mb-6">
                Request a System Audit
              </h1>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Let's assess your current operations and design a roadmap for intelligent infrastructure. Book a strategy session with our team.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <Section surface>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          <FadeIn>
            <div className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Company / Organization</label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                    placeholder="Your company"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Tell us about your operational challenges</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all resize-none"
                    placeholder="Describe your current operations, pain points, and what you're looking to achieve..."
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center px-8 py-3.5 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-foreground transition-all duration-300 hover:shadow-lg gap-2"
                >
                  Book a Strategy Session
                  <ArrowRight size={16} />
                </button>
              </form>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="lg:col-span-2 space-y-8">
              <div className="p-6 rounded-lg bg-card shadow-card">
                <h3 className="font-semibold text-foreground mb-4">What to Expect</h3>
                <ul className="space-y-3">
                  {[
                    "30-minute discovery call",
                    "Operational gap analysis",
                    "Infrastructure recommendations",
                    "Clear next steps & timeline",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1 h-1 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail size={18} className="text-accent mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-foreground">Email</div>
                    <a href="mailto:hello@speartechnologies.co" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                      hello@speartechnologies.co
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-accent mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-foreground">Location</div>
                    <span className="text-sm text-muted-foreground">Lagos, Nigeria</span>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>
    </PageLayout>
  );
};

export default Contact;

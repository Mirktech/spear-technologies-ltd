import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-sm">S</span>
              </div>
              <span className="font-semibold text-lg">Spear Technologies</span>
            </div>
            <p className="text-sm text-primary-foreground/60 leading-relaxed">
              Building intelligent software & AI infrastructure for African businesses.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-sm mb-4 text-primary-foreground/40 uppercase tracking-widest font-mono">Solutions</h4>
            <ul className="space-y-3">
              <li><Link to="/solutions" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Intelligent Software</Link></li>
              <li><Link to="/solutions" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">AI & Automation</Link></li>
              <li><Link to="/solutions" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Data & Intelligence</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-sm mb-4 text-primary-foreground/40 uppercase tracking-widest font-mono">Company</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">About</Link></li>
              <li><Link to="/case-studies" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Case Studies</Link></li>
              <li><Link to="/industries" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Industries</Link></li>
              <li><Link to="/contact" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-sm mb-4 text-primary-foreground/40 uppercase tracking-widest font-mono">Connect</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">LinkedIn</a></li>
              <li><a href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Twitter</a></li>
              <li><a href="mailto:hello@speartechnologies.co" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">hello@speartechnologies.co</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-foreground/40">
            © {new Date().getFullYear()} Spear Technologies. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-primary-foreground/40 hover:text-primary-foreground/70 transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-primary-foreground/40 hover:text-primary-foreground/70 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

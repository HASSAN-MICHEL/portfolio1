import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com",
      label: "GitHub",
    },
    {
      icon: Linkedin,
      href: "https://www.linkeding.com/in/hassan-hassan-2bb79a351",
      label: "LinkedIn",
    },
    {
      icon: Mail,
      href: "mailto:nadiraamin@26gmail.com",
      label: "Email",
    },
  ];

  const footerLinks = [
    { label: "Accueil", href: "/" },
    { label: "A propos", href: "/about" },
    { label: "Projets", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <h3 className="font-bold text-lg gradient-text mb-4">HM</h3>
            <p className="text-sm text-foreground/60">
              Fullstack developer & Data analyst Junior digital experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold text-sm mb-4">Navigation</h4>
              <ul className="space-y-2">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-foreground/60 hover:text-primary smooth-transition"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-sm mb-4">Skills</h4>
              <ul className="space-y-2">
                <li>
                  <span className="text-sm text-foreground/60">Frontend</span>
                </li>
                <li>
                  <span className="text-sm text-foreground/60">Backend</span>
                </li>
                <li>
                  <span className="text-sm text-foreground/60">DevOps</span>
                </li>
                <li>
                  <span className="text-sm text-foreground/60">Database</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-sm mb-4">Connect</h4>
              <div className="flex gap-3">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="p-2 rounded-lg bg-muted text-foreground/70 hover:bg-primary hover:text-primary-foreground smooth-transition"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-sm text-foreground/60">
            © {currentYear}  HASSAN MIMCHE Fullstack Developer. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-foreground/60 mt-4 sm:mt-0">
            <a href="#" className="hover:text-primary smooth-transition">
              Privacy Policy
            </a>
            <span>•</span>
            <a href="#" className="hover:text-primary smooth-transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { motion } from "framer-motion";
import { Instagram, Twitter, Facebook, MapPin, Phone, Mail, Github } from "lucide-react";

const GITHUB_REPO_URL = "https://github.com/templixio/restaurants";

const socialLinks = [
  { icon: Github, href: GITHUB_REPO_URL, label: "GitHub" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Facebook, href: "#", label: "Facebook" },
];

const Footer = () => {
  return (
    <footer id="footer" className="relative pt-24 pb-8 overflow-hidden">
      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-primary/5 blur-[80px]" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass rounded-3xl p-8 md:p-12 text-center mb-20 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
          <div className="relative z-10">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-depth mb-4">
              Ready to <span className="text-gradient-gold">Indulge</span>?
            </h2>
            <p className="font-body text-muted-foreground mb-8 max-w-md mx-auto">
              Reserve your table or order online for an unforgettable dining experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#"
                className="group relative inline-flex items-center justify-center px-8 py-4 font-body text-sm font-semibold tracking-wider uppercase rounded-full bg-primary text-primary-foreground overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_hsl(var(--gold)/0.4)]"
              >
                <span className="relative z-10">Reserve a Table</span>
                <div className="absolute inset-0 bg-gold-light opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </a>
              <a
                href="#menu"
                className="inline-flex items-center justify-center px-8 py-4 font-body text-sm font-medium tracking-wider uppercase rounded-full border border-foreground/20 text-foreground/80 hover:border-primary/50 hover:text-primary transition-all duration-300"
              >
                Order Online
              </a>
            </div>
          </div>
        </motion.div>

        {/* Footer Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display text-2xl font-bold text-gradient-gold mb-4">
              AUREUM
            </h3>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6">
              Where culinary artistry meets modern elegance. A dining experience
              crafted for the discerning palate.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center text-muted-foreground hover:text-primary hover:shadow-[var(--shadow-gold)] transition-all duration-300"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-display text-lg font-semibold text-foreground mb-4">
              Explore
            </h4>
            <ul className="space-y-3">
              {["Menu", "About Us", "Gallery", "Private Events", "Gift Cards"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-body text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-display text-lg font-semibold text-foreground mb-4">
              Hours
            </h4>
            <ul className="space-y-3 font-body text-sm text-muted-foreground">
              <li className="flex justify-between">
                <span>Mon – Fri</span>
                <span className="text-foreground/80">11am – 11pm</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span className="text-foreground/80">10am – 12am</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="text-foreground/80">10am – 10pm</span>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-display text-lg font-semibold text-foreground mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-primary mt-0.5 flex-shrink-0" />
                <span className="font-body text-sm text-muted-foreground">
                  42 Golden Avenue, Manhattan, NY 10019
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-primary flex-shrink-0" />
                <span className="font-body text-sm text-muted-foreground">
                  +1 (212) 555-0189
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-primary flex-shrink-0" />
                <span className="font-body text-sm text-muted-foreground">
                  hello@aureum.com
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/30 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-muted-foreground">
            © 2026 Aureum. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookies"].map((link) => (
              <a
                key={link}
                href="#"
                className="font-body text-xs text-muted-foreground hover:text-primary transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

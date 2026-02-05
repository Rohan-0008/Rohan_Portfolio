import { Github, Linkedin, Mail, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="hero-gradient py-12">
      <div className="section-container">
        <div className="flex flex-col items-center text-center">
          {/* Logo removed */}

          {/* Social Links */}
          <div className="flex items-center gap-4 mb-6">
            <a
              href="mailto:sambarurohan.tech@gmail.com"
              className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors group"
              aria-label="Email"
            >
              <Mail className="text-primary-foreground group-hover:text-accent-foreground transition-colors" size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/sambaru-rohan-384709292"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors group"
              aria-label="LinkedIn"
            >
              <Linkedin className="text-primary-foreground group-hover:text-accent-foreground transition-colors" size={18} />
            </a>
            <a
              href="https://github.com/rohan-0008"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors group"
              aria-label="GitHub"
            >
              <Github className="text-primary-foreground group-hover:text-accent-foreground transition-colors" size={18} />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-primary-foreground/70 text-center">
            © {currentYear} Sambaru Rohan.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

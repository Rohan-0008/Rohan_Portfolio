import { Award, ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "Deloitte Australia – Data Analytics Job Simulation (Forage)",
    link: "https://drive.google.com/file/d/1O43NG71WVP0YhDaH_dTSY4u_wsjGjZVv/view?usp=sharing",
  },
  {
    title: "Tata Group – GenAI Powered Data Analytics Job Simulation (Forage)",
    link: "https://drive.google.com/file/d/1BTsAcR9R6nMDcrjNpd-3e9X19RuIguI2/view?usp=sharing",
  },
  {
    title: "Oracle Cloud Infrastructure 2025 Certified Data Science Professional",
    link: "https://drive.google.com/file/d/19HNOBKLHFcyA1Ob3Z7K7w980G42RnEuA/view?usp=sharing",
  },
  {
    title: "Artificial Intelligence Fundamentals – IBM",
    link: "https://drive.google.com/file/d/15ByRjmED7jPrcivmTcfzg5GiRDaEg0V5/view?usp=sharing",
  },
];

const CertificationsSection = () => {
  return (
    <section id="certifications" className="section-padding bg-secondary">
      <div className="section-container">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              Credentials
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Certifications
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Professional certifications demonstrating commitment to continuous learning
            </p>
          </div>

          {/* Certifications Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="cert-card group">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors duration-300">
                    <Award
                      className="text-accent group-hover:text-accent-foreground transition-colors duration-300"
                      size={20}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-foreground mb-3 leading-tight">
                      {cert.title}
                    </h3>
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium accent-gradient px-4 py-2 rounded-lg text-accent-foreground hover:opacity-90 transition-opacity"
                    >
                      View Certificate
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;

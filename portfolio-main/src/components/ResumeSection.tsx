import { Download, FileText, CheckCircle } from "lucide-react";

const resumeHighlights = [
  "Hands-on experience with MySQL for database querying",
  "Proficient in Microsoft Excel for data analysis",
  "Power BI dashboard development expertise",
  "Python for Data Analysis skills",
];

const ResumeSection = () => {
  return (
    <section id="resume" className="section-padding bg-background">
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center">
          {/* Section Header */}
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Resume
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Download My Resume
          </h2>
          <p className="text-muted-foreground mb-8">
            Get a comprehensive overview of my skills, experience, and qualifications
          </p>

          {/* Resume Preview Card */}
          <div className="bg-card rounded-xl p-8 border border-border mb-8">
            <div className="w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-6">
              <FileText className="text-accent" size={32} />
            </div>

            <h3 className="text-xl font-semibold text-foreground mb-4">
              Sambaru Rohan - Data Analyst Resume
            </h3>

            <ul className="text-left max-w-md mx-auto space-y-3 mb-8">
              {resumeHighlights.map((highlight, index) => (
                <li key={index} className="flex items-center gap-3 text-muted-foreground">
                  <CheckCircle className="text-accent flex-shrink-0" size={18} />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <a
              href="/Rohan_Resume.pdf"
              download="Rohan_Resume.pdf"
              className="accent-gradient inline-flex items-center gap-2 px-8 py-4 rounded-lg font-semibold text-accent-foreground hover:opacity-90 transition-opacity"
            >
              <Download size={20} />
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;

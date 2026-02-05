import { ArrowDown, FileText } from "lucide-react";

const HeroSection = () => {
  const handleScrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToResume = () => {
    const element = document.querySelector("#resume");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="bg-background min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-8">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse-subtle" />
            <span className="text-sm font-medium text-foreground/80">
              Open to Opportunities
            </span>
          </div>

          {/* Name */}
          <h1 className="animate-fade-in-delay-1 text-4xl sm:text-5xl lg:text-7xl font-bold text-foreground mb-4">
            Sambaru Rohan
          </h1>

          {/* Title */}
          <p className="animate-fade-in-delay-2 text-xl sm:text-2xl lg:text-3xl font-medium text-accent mb-6">
            Aspiring Data Analyst
          </p>

          {/* Tagline */}
          <p className="animate-fade-in-delay-3 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Aspiring data analyst with hands-on experience in Excel dashboards, SQL queries, 
            Power BI reports, and Python-based data analysis.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-in-delay-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleScrollToProjects}
              className="accent-gradient w-full sm:w-auto px-8 py-4 rounded-lg font-semibold text-accent-foreground hover:opacity-90 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              View Projects
              <ArrowDown size={18} className="group-hover:translate-y-1 transition-transform" />
            </button>
            <button
              onClick={handleScrollToResume}
              className="w-full sm:w-auto px-8 py-4 rounded-lg font-semibold border-2 border-foreground/30 text-foreground hover:bg-foreground/10 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <FileText size={18} />
              Download Resume
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="text-muted-foreground" size={24} />
      </div>
    </section>
  );
};

export default HeroSection;

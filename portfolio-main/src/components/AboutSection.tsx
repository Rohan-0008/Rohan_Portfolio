import { User, Target, TrendingUp } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="section-container">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              About Me
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Turning Data Into Insights
            </h2>
          </div>

          {/* About Content */}
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              I am a passionate Data Analytics student with a strong interest in transforming 
              raw data into meaningful insights that support informed business decisions. My 
              journey into data analytics started with curiosity about how data drives strategy, 
              and it has grown into a focused effort to build practical, real-world analytical 
              skills through hands-on projects.
            </p>
            <p>
              I have experience working with MySQL, Excel, Power BI, and Python for data cleaning, 
              analysis, and visualization. I enjoy creating clear dashboards and reports that 
              simplify complex data and tell impactful stories. My goal is to continue learning, 
              apply data-driven thinking, and contribute to organizations by turning data into 
              actionable outcomes.
            </p>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-card rounded-xl p-6 border border-border card-hover">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <User className="text-accent" size={24} />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Data Enthusiast</h3>
              <p className="text-sm text-muted-foreground">
                Passionate about uncovering patterns and trends hidden in data
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border card-hover">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <Target className="text-accent" size={24} />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Problem Solver</h3>
              <p className="text-sm text-muted-foreground">
                Focused on delivering actionable insights that drive decisions
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border card-hover">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <TrendingUp className="text-accent" size={24} />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Continuous Learner</h3>
              <p className="text-sm text-muted-foreground">
                Always expanding skills through hands-on projects and courses
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

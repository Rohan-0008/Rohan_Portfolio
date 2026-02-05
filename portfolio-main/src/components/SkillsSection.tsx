import { Database, FileSpreadsheet, BarChart3, Code } from "lucide-react";

const skills = [
  {
    name: "MySQL",
    icon: Database,
    description: "Writing queries, joins, aggregations for data analysis",
  },
  {
    name: "Microsoft Excel",
    icon: FileSpreadsheet,
    description: "Data cleaning, Pivot Tables, Dashboards",
  },
  {
    name: "Power BI",
    icon: BarChart3,
    description: "Interactive reports and visual dashboards",
  },
  {
    name: "Python for Data Analysis",
    icon: Code,
    description: "Pandas, Numpy, Matplotlib, Seaborn",
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding bg-secondary">
      <div className="section-container">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              Technical Skills
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Tools & Technologies
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Core competencies I've developed through coursework and real-world projects
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="bg-card rounded-xl p-6 border border-border text-center card-hover group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent transition-colors duration-300">
                  <skill.icon
                    className="text-accent group-hover:text-accent-foreground transition-colors duration-300"
                    size={28}
                  />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{skill.name}</h3>
                <p className="text-sm text-muted-foreground">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

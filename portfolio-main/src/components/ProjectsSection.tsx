import { ExternalLink, Github, BarChart, CreditCard, Coffee } from "lucide-react";

const projects = [
  {
    title: "Deloitte Australia – Data Analytics Job Simulation (Forage)",
    icon: BarChart,
    bullets: [
      "Analyzed employee compensation data using equality scores (–100 to +100) to assess gender pay fairness across roles and factories.",
      "Classified equality scores into Fair, Unfair, and Highly Discriminative categories.",
      "Analyzed machine telemetry data by assigning 10 minutes per unhealthy event and built interactive Tableau dashboards with cross-filtering.",
    ],
    github: "https://github.com/Rohan-0008/Deloitte_Data_Analytics_Job_simulation.git",
  },
  {
    title: "Credit Card Transaction Analysis",
    icon: CreditCard,
    bullets: [
      "Analyzed 50K+ credit card transactions, identifying that the top ~20% of customers contributed ~60–65% of total spend.",
      "Observed 10–15% week-over-week variation and found 3–4 merchant categories driving 70%+ of transactions.",
      "Built Power BI dashboards to track total spend, customer segments, and category-wise contribution.",
    ],
    github: "https://github.com/Rohan-0008/Credit_Card_Financial_Dashboard.git",
  },
  {
    title: "Coffee Shop Sales Analysis",
    icon: Coffee,
    bullets: [
      "Analyzed sales data generating ₹6.98 lakh revenue from 149,116 customer footfalls, with an average bill value of ₹4.69.",
      "Identified peak ordering hours (7–10 AM) and top categories: Coffee (39%) and Bakery (28%).",
      "Built Excel dashboards using Pivot Tables for store-wise and weekday trend analysis.",
    ],
    github: "https://github.com/Rohan-0008/Coffee_Shop_Sales_Dashboard.git",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding bg-background">
      <div className="section-container">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              Portfolio
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Featured Projects
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Real-world data analysis projects showcasing my analytical skills
            </p>
          </div>

          {/* Projects Grid */}
          <div className="space-y-8">
            {projects.map((project, index) => (
              <div key={index} className="project-card group">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors duration-300">
                    <project.icon
                      className="text-accent group-hover:text-accent-foreground transition-colors duration-300"
                      size={24}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {project.bullets.map((bullet, bulletIndex) => (
                    <li
                      key={bulletIndex}
                      className="flex items-start gap-3 text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
                >
                  <Github size={16} />
                  View on GitHub
                  <ExternalLink size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

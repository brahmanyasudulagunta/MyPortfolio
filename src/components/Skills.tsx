import { motion } from "framer-motion";

const skillsData = [
  {
    title: "Languages",
    skills: ["Python", "SQL (T-SQL)", "TypeScript", "Go", "Bash / Shell", "YAML"],
  },
  {
    title: "Cloud & Azure",
    skills: ["Microsoft Azure", "Azure Functions", "Azure Blob Storage", "Azure SQL", "Microsoft Graph API", "AWS", "Google Cloud", "OpenStack"],
  },
  {
    title: "Data Engineering",
    skills: ["ETL Pipelines", "Data Quality Rules", "SQL Server", "PostgreSQL", "MySQL", "Redis", "SQLAlchemy"],
  },
  {
    title: "AI & APIs",
    skills: ["Anthropic Claude API", "OpenAI API", "Gemini API", "RAG", "ChromaDB", "LangChain", "FastAPI", "React"],
  },
  {
    title: "DevOps & IaC",
    skills: ["Docker", "Kubernetes", "Helm", "ArgoCD", "Terraform", "Ansible", "GitHub Actions", "Jenkins", "Git", "Linux"],
  },
  {
    title: "Observability & Security",
    skills: ["Prometheus", "Grafana", "OpenTelemetry", "Nginx", "HashiCorp Vault", "Trivy", "RBAC", "NetworkPolicies", "SSL / TLS"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-background relative">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header Section */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-semibold tracking-widest text-primary uppercase mb-4">
            TOOLKIT
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Skills
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Technologies and platforms I use to build data pipelines, AI-enabled applications, and cloud infrastructure.
          </p>
          <div className="w-16 h-0.5 bg-primary/40 mt-10" />
        </motion.div>

        {/* Skills List */}
        <div className="flex flex-col gap-10">
          {skillsData.map((category, index) => (
            <motion.div
              key={index}
              className="flex flex-col md:flex-row gap-4 md:gap-16 items-start"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              {/* Left Column: Category Label */}
              <div className="md:w-64 shrink-0 mt-1.5">
                <h3 className="text-sm font-bold tracking-[0.2em] text-foreground uppercase">
                  {category.title}
                </h3>
              </div>

              {/* Right Column: Pill Tags */}
              <div className="flex flex-wrap gap-2.5 flex-1">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3.5 py-1.5 bg-secondary border border-border/80 text-muted-foreground rounded-full text-sm font-medium hover:text-foreground hover:bg-secondary/80 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

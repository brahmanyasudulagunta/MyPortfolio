import { motion } from "framer-motion";

const experience = [
  {
    company: "DataFactZ",
    role: "Artificial Intelligence Engineer",
    location: "Northville, MI",
    period: "Jul 2026 - Present",
  },
  {
    company: "National Remote Sensing Centre (NRSC), ISRO",
    role: "Cloud Infrastructure Intern",
    location: "Hyderabad, India",
    period: "Jan 2024 - May 2024",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative">
        {/* Header */}
        <div className="mb-16">
          <p className="text-xs font-bold tracking-widest text-primary uppercase mb-2">CAREER</p>
          <h2 className="text-4xl font-bold mb-3">Experience</h2>
          <div className="w-12 h-px bg-primary/50 mt-6" />
        </div>

        <div className="grid lg:grid-cols-2 gap-6 w-full">
          {experience.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-card border border-border/50 hover:border-border transition-colors flex flex-col h-full"
            >
              {/* Header: Company and Date */}
              <div className="flex justify-between items-start gap-4 mb-1.5">
                <h3 className="text-lg font-bold text-foreground">{item.company}</h3>
                <span className="text-[11px] text-muted-foreground shrink-0 mt-1">{item.period}</span>
              </div>

              {/* Role */}
              <p className="text-sm font-medium text-primary mb-6">{item.role}</p>

              {/* Location */}
              <p className="text-xs text-muted-foreground mt-auto">{item.location}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

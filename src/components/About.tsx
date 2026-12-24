import { motion } from "framer-motion";
import { AnimatedSection, AnimatedTitle } from "./animations/AnimatedSection";

const highlights = [
  { value: "10+", label: "Projects Built" },
  { value: "May 2026", label: "MS CS Graduate" },
  { value: "AI & Data", label: "Focus Area" },
  { value: "OPT / STEM", label: "Work Auth" },
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative">

        {/* Header */}
        <div className="mb-16">
          <p className="text-xs font-bold tracking-widest text-primary uppercase mb-2">INTRO</p>
          <h2 className="text-4xl font-bold mb-3 text-foreground">About Me</h2>
          <div className="w-12 h-px bg-primary/50 mt-6" />
        </div>

        <div className="w-full">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">

            {/* Left Side: Text */}
            <div className="w-full lg:w-1/2">
              <AnimatedSection className="space-y-6 text-lg text-muted-foreground">
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative pl-4 border-l-2 border-primary/50"
                >
                  I'm an Artificial Intelligence Engineer at DataFactZ with an M.S. in Computer Science from Texas Tech
                  University (May 2026) and a B.Tech in Computer Science from VIT.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="relative pl-4 border-l-2 border-transparent hover:border-primary/30 transition-colors"
                >
                  My background spans data engineering, AI pipelines, and cloud infrastructure. I work mainly with
                  Python, SQL, Docker, Kubernetes, Terraform, and CI/CD tooling, with a focus on building systems that
                  are reliable, maintainable, and straightforward to operate.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="relative pl-4 border-l-2 border-transparent hover:border-primary/30 transition-colors"
                >
                  I prefer practical engineering over buzzwords: clean code, automated workflows, and clear
                  documentation. I'm open to full-time roles in data engineering, AI data pipelines, and cloud
                  infrastructure.
                </motion.p>
              </AnimatedSection>
            </div>

            {/* Right Side: Stats Grid */}
            <div className="w-full lg:w-1/2">
              <motion.div
                className="grid grid-cols-2 gap-4 lg:gap-6"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.1 } }
                }}
              >
                {highlights.map((item) => (
                  <motion.div
                    key={item.label}
                    variants={{
                      hidden: { opacity: 0, y: 30, scale: 0.9 },
                      visible: { opacity: 1, y: 0, scale: 1 }
                    }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    transition={{ duration: 0.4 }}
                    className="relative group"
                  >
                    <div className="p-8 rounded-xl bg-card border border-border/80 transition-all shadow-sm hover:shadow-md text-center h-full flex flex-col items-center justify-center min-h-[160px]">
                      <h3 className="text-3xl lg:text-4xl font-extrabold text-primary mb-3 tracking-tight">{item.value}</h3>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-[0.1em]">{item.label}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

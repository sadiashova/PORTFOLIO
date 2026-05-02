"use client"

import { motion } from "framer-motion"
import { Rocket, Users, GitBranch } from "lucide-react"

const reasons = [
  {
    icon: Rocket,
    title: "Startup Ready",
    description: "Comfortable taking initiative and working in fast-paced environments",
    gradient: "from-primary to-accent",
  },
  {
    icon: Users,
    title: "Community-Driven",
    description: "Proven experience managing and engaging student communities",
    gradient: "from-accent to-primary",
  },
  {
    icon: GitBranch,
    title: "Bridge Builder",
    description: "Able to connect technical knowledge with communication and outreach",
    gradient: "from-primary to-accent",
  },
]

export function WhyForgeSection() {
  return (
    <section id="why-forge" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why <span className="text-primary">Forge</span> Internship?
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8 h-full hover:border-primary/50 transition-all duration-300 overflow-hidden">
                {/* Subtle gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${reason.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                <div className="relative z-10">
                  <motion.div
                    className={`inline-flex p-4 rounded-2xl mb-6 bg-gradient-to-br ${reason.gradient}`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <reason.icon className="h-8 w-8 text-background" />
                  </motion.div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {reason.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

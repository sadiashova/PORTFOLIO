"use client"

import { motion } from "framer-motion"
import { TrendingUp, Code2, Briefcase } from "lucide-react"

const skillCategories = [
  {
    title: "Growth & Outreach",
    icon: TrendingUp,
    color: "primary",
    skills: ["Social Media Strategy", "Student Engagement", "Public Speaking", "English Fluency"],
  },
  {
    title: "Technical",
    icon: Code2,
    color: "accent",
    skills: ["React.js", "Node.js", "MongoDB", "C++", "IoT (Arduino)"],
  },
  {
    title: "Professional",
    icon: Briefcase,
    color: "primary",
    skills: ["Team Leadership", "Coordination", "Rapid Learning", "Adaptability"],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Skill <span className="text-primary">Matrix</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8 h-full hover:border-primary/50 transition-all duration-300">
                <div className={`inline-flex p-3 rounded-xl mb-6 ${category.color === "primary" ? "bg-primary/20" : "bg-accent/20"}`}>
                  <category.icon className={`h-7 w-7 ${category.color === "primary" ? "text-primary" : "text-accent"}`} />
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-6">{category.title}</h3>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.1 * i }}
                      viewport={{ once: true }}
                      className={`px-4 py-2 rounded-full text-sm font-medium ${
                        category.color === "primary"
                          ? "bg-primary/10 text-primary border border-primary/20"
                          : "bg-accent/10 text-accent border border-accent/20"
                      } hover:scale-105 transition-transform cursor-default`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

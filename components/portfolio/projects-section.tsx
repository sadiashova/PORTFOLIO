"use client"

import { motion } from "framer-motion"
import { Github, ExternalLink, Cpu, Users, Volume2, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const projects = [
  {
    type: "technical",
    title: "Silent Area Alert System",
    icon: Volume2,
    features: [
      "IoT-based solution using Arduino and web technologies",
      "Detects real-time sound levels and triggers alerts",
      "Designed to maintain discipline in silent environments",
      "Demonstrates real-world problem-solving",
    ],
    links: {
      github: "https://github.com/sadiashova/SilentAlert",
      demo: "https://drive.google.com/file/d/1-SitatzEP4-xxjuFIZxuTUImOy9lVRl8/view?usp=sharing",
    },
  },
  {
    type: "leadership",
    title: "Campus Hero & Team Coordination",
    icon: Award,
    features: [
      "Campus Hero 2025 at Programming Hero",
      "Led Guest Hospitality in HeroUnion 1.0",
      "Managed interactions with 450+ alumni participants",
      "Drove student engagement and communication",
    ],
    links: null,
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Impact <span className="text-primary">Showcase</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 group overflow-hidden">
                <div className={`h-2 ${project.type === "technical" ? "bg-gradient-to-r from-primary to-accent" : "bg-gradient-to-r from-accent to-primary"}`} />
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg ${project.type === "technical" ? "bg-primary/20" : "bg-accent/20"}`}>
                      {project.type === "technical" ? (
                        <Cpu className="h-5 w-5 text-primary" />
                      ) : (
                        <Users className="h-5 w-5 text-accent" />
                      )}
                    </div>
                    <span className={`text-xs font-semibold uppercase tracking-wider ${project.type === "technical" ? "text-primary" : "text-accent"}`}>
                      {project.type}
                    </span>
                  </div>
                  <CardTitle className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-foreground/80">
                        <span className={`mt-2 h-1.5 w-1.5 rounded-full flex-shrink-0 ${project.type === "technical" ? "bg-primary" : "bg-accent"}`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {project.links && (
                    <div className="flex gap-3 pt-4">
                      <Button
                        size="sm"
                        className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full"
                        asChild
                      >
                        <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 h-4 w-4" />
                          GitHub Repo
                        </a>
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-primary/50 text-primary hover:bg-primary/10 rounded-full"
                        asChild
                      >
                        <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Live Demo
                        </a>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

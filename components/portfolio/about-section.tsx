"use client"

import { motion } from "framer-motion"
import { GraduationCap, Code2, Users } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-12 rounded-full" />

          <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8 md:p-12">
            <p className="text-lg md:text-xl text-foreground/90 leading-relaxed mb-8 text-pretty">
              I am a computer science and engineering student at Manarat International University with a strong foundation in MERN stack development and a passion for building practical, real-world solutions.
            </p>
            <p className="text-lg md:text-xl text-foreground/90 leading-relaxed text-pretty">
              I am also interested in communication, outreach, and leadership, with experience in engaging student communities and working in fast-paced, collaborative environments. I am a quick learner, adaptable, and motivated to contribute in both technical and people-focused roles.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <motion.div
                className="flex items-center gap-4 p-4 rounded-xl bg-primary/10 border border-primary/20"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="p-3 rounded-lg bg-primary/20">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">CSE Student</p>
                  <p className="text-sm text-muted-foreground">Manarat International University</p>
                </div>
              </motion.div>

              <motion.div
                className="flex items-center gap-4 p-4 rounded-xl bg-accent/10 border border-accent/20"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="p-3 rounded-lg bg-accent/20">
                  <Code2 className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">MERN Stack</p>
                  <p className="text-sm text-muted-foreground">Full-Stack Developer</p>
                </div>
              </motion.div>

              <motion.div
                className="flex items-center gap-4 p-4 rounded-xl bg-primary/10 border border-primary/20"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="p-3 rounded-lg bg-primary/20">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Campus Hero</p>
                  <p className="text-sm text-muted-foreground">Programming Hero 2025</p>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

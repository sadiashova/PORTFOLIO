"use client"

import { motion } from "framer-motion"
import { Rocket } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-8 border-t border-border/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2 text-muted-foreground">
            <span>Built for the</span>
            <span className="font-bold text-primary">Forge Internship</span>
            <Rocket className="h-4 w-4 text-accent" />
          </div>
          
          <div className="flex items-center gap-2 text-muted-foreground">
            <span>Focused on</span>
            <span className="font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Impact
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

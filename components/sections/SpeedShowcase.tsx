"use client"

import { motion } from "framer-motion"
import { Activity, Download, Upload, Zap } from "lucide-react"

export function SpeedShowcase() {
  return (
    <section id="speeds" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl font-bold mb-6 text-white"
          >
            Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">Pure Speed</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-lg max-w-2xl mx-auto"
          >
            Stop waiting. Start experiencing the internet without limits.
            Our 100% fiber optic network delivers uncompromised performance.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            { label: "Download", value: "5 Gbps", icon: Download, delay: 0.1, color: "text-blue-400" },
            { label: "Upload", value: "5 Gbps", icon: Upload, delay: 0.2, color: "text-indigo-400" },
            { label: "Latency", value: "< 2ms", icon: Activity, delay: 0.3, color: "text-purple-400" },
            { label: "Uptime", value: "99.99%", icon: Zap, delay: 0.4, color: "text-amber-400" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: stat.delay, duration: 0.5 }}
              className="relative p-8 rounded-2xl bg-white/5 border border-white/10 overflow-hidden group hover:bg-white/10 transition-colors"
            >
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className={`mb-4 ${stat.color}`}>
                <stat.icon size={32} />
              </div>
              
              <h3 className="text-4xl font-bold text-white mb-2 font-heading tracking-tight">
                {stat.value}
              </h3>
              <p className="text-white/50 font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

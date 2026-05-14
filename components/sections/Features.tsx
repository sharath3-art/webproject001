"use client"

import { motion } from "framer-motion"
import { Shield, Clock, Wifi, Cpu, Settings, Headset } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Unmatched Reliability",
    description: "Our active optical network ensures a dedicated connection that never slows down, even during peak hours."
  },
  {
    icon: Clock,
    title: "Ultra-Low Latency",
    description: "Sub-2ms ping times mean competitive gamers and day traders have the edge they need."
  },
  {
    icon: Wifi,
    title: "Advanced Wi-Fi 7",
    description: "Included mesh systems provide wall-to-wall coverage, eliminating dead zones permanently."
  },
  {
    icon: Cpu,
    title: "Future-Ready Infra",
    description: "Our 10G-capable fiber lines mean you're ready for the technologies of tomorrow, today."
  },
  {
    icon: Settings,
    title: "Proactive Monitoring",
    description: "We identify and fix network anomalies before they ever affect your connection."
  },
  {
    icon: Headset,
    title: "24/7 Premium Support",
    description: "Skip the robots. Get instant access to local networking experts whenever you need them."
  }
]

export function Features() {
  return (
    <section className="py-32 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-blue-900/5" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-16 mb-20">
          <div className="flex-1">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-heading text-4xl md:text-5xl font-bold mb-6 text-white"
            >
              Why Choose NETRUN
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-white/60 text-lg"
            >
              We're not just an ISP. We are an engineering company dedicated to providing the most advanced digital infrastructure available to modern homes and businesses.
            </motion.p>
          </div>
          <div className="flex-1" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6">
                <feature.icon className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-white/50 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

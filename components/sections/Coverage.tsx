"use client"

import { motion } from "framer-motion"
import { MapPin, Search } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Coverage() {
  return (
    <section id="coverage" className="py-32 bg-black relative overflow-hidden">
      {/* Map Abstract Background */}
      <div className="absolute inset-0 opacity-[0.15]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/30 rounded-full blur-[100px]" />
        
        {/* Hex Grid pattern for map tech feel */}
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15z' fill-opacity='0.05' fill='%232563eb' stroke='%232563eb' stroke-opacity='0.2' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 100px'
        }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm mb-8"
          >
            <MapPin size={16} />
            <span>Expanding Daily</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl font-bold mb-6 text-white"
          >
            Check Availability In Your Area
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg mb-12"
          >
            We are rapidly deploying our fiber network to new neighborhoods. Enter your address to see if NETRUN is available at your home.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-3 max-w-2xl mx-auto"
          >
            <div className="relative flex-grow w-full">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-white/40" />
              </div>
              <input 
                type="text" 
                placeholder="Enter your street address" 
                className="w-full h-14 pl-12 pr-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-white placeholder:text-white/40 transition-all"
              />
            </div>
            <Button variant="glow" size="lg" className="w-full sm:w-auto h-14 px-8 shrink-0">
              Check Service
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

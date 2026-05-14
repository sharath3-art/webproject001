"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Smartphone, BarChart3, ShieldCheck } from "lucide-react"

export function SupportApp() {
  return (
    <section id="support" className="py-32 relative overflow-hidden bg-gradient-to-b from-black to-blue-950/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm mb-8"
            >
              <Smartphone size={16} />
              <span>The NETRUN App</span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-heading text-4xl md:text-5xl font-bold mb-6 text-white"
            >
              Control Your Network from Anywhere
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/60 text-lg mb-10 max-w-xl"
            >
              Manage your connected devices, run speed tests, set up guest networks, and instantly chat with support directly from our beautifully designed mobile app.
            </motion.p>

            <div className="space-y-6 mb-10">
              {[
                { icon: BarChart3, text: "Real-time bandwidth monitoring" },
                { icon: ShieldCheck, text: "Advanced parental controls & security" },
                { icon: Smartphone, text: "Instant device prioritization" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (i * 0.1) }}
                  className="flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <span className="text-white/80">{item.text}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <Button variant="glow" size="lg">Download the App</Button>
            </motion.div>
          </div>

          <div className="flex-1 relative w-full max-w-md mx-auto lg:max-w-none">
            {/* App Mockup Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[500px] bg-blue-600/30 blur-[100px] rounded-full" />
            
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative mx-auto w-[300px] h-[600px] bg-black border-[8px] border-white/10 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col"
            >
              {/* iPhone Notch Mockup */}
              <div className="absolute top-0 inset-x-0 h-6 flex justify-center">
                <div className="w-32 h-6 bg-white/10 rounded-b-xl backdrop-blur-md" />
              </div>

              {/* Fake App UI */}
              <div className="flex-1 p-6 pt-12 flex flex-col gap-6">
                <div className="flex justify-between items-center text-white">
                  <div>
                    <div className="text-sm text-white/50">Current Status</div>
                    <div className="font-semibold text-green-400 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      Online & Fast
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/10" />
                </div>

                <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-600/20 to-indigo-600/20 border border-blue-500/20">
                  <div className="text-sm text-white/50 mb-1">Download Speed</div>
                  <div className="text-4xl font-heading font-bold text-white mb-4">4,921 <span className="text-xl text-white/50">Mbps</span></div>
                  
                  <div className="text-sm text-white/50 mb-1">Upload Speed</div>
                  <div className="text-4xl font-heading font-bold text-white">4,850 <span className="text-xl text-white/50">Mbps</span></div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center gap-2">
                    <ShieldCheck className="text-blue-400" />
                    <span className="text-xs text-white/70">Security</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center gap-2">
                    <Smartphone className="text-blue-400" />
                    <span className="text-xs text-white/70">Devices (12)</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

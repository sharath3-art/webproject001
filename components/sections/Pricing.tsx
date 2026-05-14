"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Gigabit",
    speed: "1 Gbps",
    price: "$69",
    description: "Perfect for heavy streaming, gaming, and working from home.",
    features: ["Symmetrical Speeds", "No Data Caps", "Free Installation", "Premium Wi-Fi 6 Router"],
    popular: false,
  },
  {
    name: "Hyper",
    speed: "2 Gbps",
    price: "$99",
    description: "Built for smart homes with multiple power users and devices.",
    features: ["Symmetrical Speeds", "No Data Caps", "Free Installation", "Wi-Fi 6E Mesh System", "Priority Support"],
    popular: true,
  },
  {
    name: "Quantum",
    speed: "5 Gbps",
    price: "$149",
    description: "The ultimate connection for creators and tech enthusiasts.",
    features: ["Symmetrical Speeds", "No Data Caps", "Free Installation", "Wi-Fi 7 Mesh System", "24/7 Dedicated Support", "Static IP Included"],
    popular: false,
  }
]

export function Pricing() {
  return (
    <section id="pricing" className="py-32 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl font-bold mb-6 text-white"
          >
            Simple, Transparent Pricing
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-lg max-w-2xl mx-auto"
          >
            No hidden fees, no annual contracts, no data caps. Just pure speed.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`relative rounded-3xl p-8 flex flex-col ${
                plan.popular 
                  ? "bg-white/10 border-blue-500 shadow-[0_0_40px_rgba(37,99,235,0.15)] border-2" 
                  : "bg-white/5 border-white/10 border"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-0 right-0 flex justify-center">
                  <span className="bg-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-medium text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-5xl font-bold font-heading text-white">{plan.price}</span>
                  <span className="text-white/50">/mo</span>
                </div>
                <div className="inline-block px-3 py-1 bg-white/10 rounded-lg mb-4">
                  <span className="font-semibold text-blue-400">{plan.speed}</span>
                </div>
                <p className="text-white/60 text-sm h-10">{plan.description}</p>
              </div>

              <div className="flex-grow space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <Check className="w-3 h-3 text-blue-400" />
                    </div>
                    <span className="text-sm text-white/80">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                variant={plan.popular ? "glow" : "outline"} 
                className={`w-full ${!plan.popular && "hover:bg-white hover:text-black"}`}
              >
                Select Plan
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

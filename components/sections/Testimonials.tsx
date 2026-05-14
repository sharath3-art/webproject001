"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Content Creator",
    text: "I upload massive 4K video files daily. What used to take hours now takes minutes. NETRUN has literally changed how I run my business.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Competitive Gamer",
    text: "The latency is unreal. I'm consistently getting 1-2ms ping in my favorite competitive shooters. It's the smoothest gaming experience I've ever had.",
    rating: 5,
  },
  {
    name: "David & Emma",
    role: "Smart Home Enthusiasts",
    text: "With over 60 smart devices, our old ISP constantly dropped connections. Since switching to NETRUN's 2-Gig plan, everything works flawlessly.",
    rating: 5,
  }
]

export function Testimonials() {
  return (
    <section className="py-32 relative border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl font-bold mb-6 text-white"
          >
            Loved by Power Users
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-blue-500 text-blue-500" />
                ))}
              </div>
              
              <p className="text-white/80 mb-8 leading-relaxed">
                "{testimonial.text}"
              </p>
              
              <div>
                <div className="font-semibold text-white">{testimonial.name}</div>
                <div className="text-sm text-white/50">{testimonial.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

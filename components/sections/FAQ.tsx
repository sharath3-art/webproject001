"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "Do you have data caps?",
    answer: "No. We believe the internet should be unlimited. None of our plans have data caps, overage fees, or throttling. Ever."
  },
  {
    question: "How much does installation cost?",
    answer: "Installation is 100% free for all new customers. Our expert technicians will run the fiber line directly into your home and set up your included mesh Wi-Fi system at no charge."
  },
  {
    question: "Do I need to sign an annual contract?",
    answer: "Never. We don't believe in trapping customers. All of our plans are month-to-month. If we stop delivering an exceptional experience, you're free to leave without any cancellation fees."
  },
  {
    question: "What equipment is included?",
    answer: "Our Gigabit plan includes a premium Wi-Fi 6 router. Hyper and Quantum plans include advanced Mesh Wi-Fi systems (Wi-Fi 6E and Wi-Fi 7 respectively) to ensure flawless coverage throughout your entire home."
  },
  {
    question: "How long does it take to get connected?",
    answer: "If your address is in our current coverage zone, we can usually have a technician at your home within 48 hours to complete the installation."
  }
]

export function FAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null)

  return (
    <section className="py-32 bg-black relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl font-bold mb-6 text-white"
          >
            Frequently Asked Questions
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border border-white/10 rounded-2xl bg-white/5 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex items-center justify-between w-full p-6 text-left"
              >
                <span className="text-lg font-medium text-white">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-white/50 transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="p-6 pt-0 text-white/60 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

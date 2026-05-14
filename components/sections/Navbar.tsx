"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/80 backdrop-blur-md border-b border-white/10 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.5)] group-hover:shadow-[0_0_25px_rgba(37,99,235,0.8)] transition-all">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 22h20L12 2z" fill="currentColor"/>
            </svg>
          </div>
          <span className="font-heading font-bold text-xl tracking-wider text-white">NETRUN</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="#speeds" className="text-sm text-white/70 hover:text-white transition-colors">Speeds</Link>
          <Link href="#pricing" className="text-sm text-white/70 hover:text-white transition-colors">Plans</Link>
          <Link href="#coverage" className="text-sm text-white/70 hover:text-white transition-colors">Coverage</Link>
          <Link href="#support" className="text-sm text-white/70 hover:text-white transition-colors">Support</Link>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden md:block text-sm text-white/70 hover:text-white cursor-pointer transition-colors">
            Sign In
          </div>
          <Button variant="glow" size="sm">Check Availability</Button>
        </div>
      </div>
    </motion.header>
  )
}

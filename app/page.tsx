import { Navbar } from "@/components/sections/Navbar"
import { Hero } from "@/components/sections/Hero"
import { SpeedShowcase } from "@/components/sections/SpeedShowcase"
import { Pricing } from "@/components/sections/Pricing"
import { Features } from "@/components/sections/Features"
import { Coverage } from "@/components/sections/Coverage"
import { Testimonials } from "@/components/sections/Testimonials"
import { SupportApp } from "@/components/sections/SupportApp"
import { FAQ } from "@/components/sections/FAQ"
import { Footer } from "@/components/sections/Footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-black selection:bg-blue-500/30">
      <Navbar />
      <Hero />
      <SpeedShowcase />
      <Features />
      <Pricing />
      <Coverage />
      <Testimonials />
      <SupportApp />
      <FAQ />
      <Footer />
    </main>
  );
}

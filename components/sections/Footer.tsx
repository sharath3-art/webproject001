import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/10 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 22h20L12 2z" fill="currentColor"/>
                </svg>
              </div>
              <span className="font-heading font-bold text-xl tracking-wider text-white">NETRUN</span>
            </Link>
            <p className="text-white/50 text-sm max-w-xs mb-8">
              Building the physical foundation for the digital future. Ultra-fast, perfectly reliable fiber internet.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-blue-600/20 hover:text-blue-400 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-blue-600/20 hover:text-blue-400 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-blue-600/20 hover:text-blue-400 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-blue-600/20 hover:text-blue-400 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Services</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-white/50 hover:text-white text-sm transition-colors">Residential Fiber</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-white text-sm transition-colors">Business Fiber</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-white text-sm transition-colors">Enterprise Solutions</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-white text-sm transition-colors">Managed Wi-Fi</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-white/50 hover:text-white text-sm transition-colors">About Us</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-white text-sm transition-colors">Careers</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-white text-sm transition-colors">Network Map</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-white text-sm transition-colors">Newsroom</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Support</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-white/50 hover:text-white text-sm transition-colors">Help Center</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-white text-sm transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-white text-sm transition-colors">System Status</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-white text-sm transition-colors">Download App</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Netrun Fibernet Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-white/40 hover:text-white text-sm transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-white/40 hover:text-white text-sm transition-colors">Terms of Service</Link>
            <Link href="#" className="text-white/40 hover:text-white text-sm transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

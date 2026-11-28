import { Camera, Film, Mail, Plus, User } from 'lucide-react';

interface NavbarProps {
  onOpenCurate: () => void;
  activeSection: string;
}

export function Navbar({ onOpenCurate, activeSection }: NavbarProps) {
  return (
    <>
      {/* Top Bar: 3-Zone Contract on desktop, compact 48px bar on mobile */}
      <header className="sticky top-0 z-40 w-full bg-[#050505]/90 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-12 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="text-base md:text-lg font-semibold tracking-tight text-[#F5F5F4] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] rounded-sm"
          >
            Nolan Vance
          </a>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A1A1AA]"
          >
            <a
              href="#photography"
              className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 focus-visible:outline-none focus-visible:text-white ${
                activeSection === 'photography'
                  ? 'text-[#F5F5F4] border-[#D4A853]'
                  : 'border-transparent hover:text-[#F5F5F4]'
              }`}
            >
              Photography
            </a>
            <a
              href="#films"
              className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 focus-visible:outline-none focus-visible:text-white ${
                activeSection === 'films'
                  ? 'text-[#F5F5F4] border-[#D4A853]'
                  : 'border-transparent hover:text-[#F5F5F4]'
              }`}
            >
              Films
            </a>
            <a
              href="#about"
              className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 focus-visible:outline-none focus-visible:text-white ${
                activeSection === 'about'
                  ? 'text-[#F5F5F4] border-[#D4A853]'
                  : 'border-transparent hover:text-[#F5F5F4]'
              }`}
            >
              About
            </a>
            <a
              href="#contact"
              className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 focus-visible:outline-none focus-visible:text-white ${
                activeSection === 'contact'
                  ? 'text-[#F5F5F4] border-[#D4A853]'
                  : 'border-transparent hover:text-[#F5F5F4]'
              }`}
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenCurate}
              className="inline-flex items-center justify-center gap-1.5 min-h-[36px] md:min-h-[40px] px-3.5 md:px-4 py-1.5 text-xs font-medium text-[#050505] bg-[#F5F5F4] hover:bg-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Curate Works</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Thumb-Zone Navigation (54px height; combined with 48px top bar = 102px <= 12.1% of 844px) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-[#08080A]/95 backdrop-blur-md border-t border-white/[0.1] grid grid-cols-4 items-center px-2"
      >
        <a
          href="#photography"
          className={`flex flex-col items-center justify-center min-h-[44px] rounded-lg transition-colors ${
            activeSection === 'photography' ? 'text-[#D4A853]' : 'text-[#A1A1AA] hover:text-white'
          }`}
        >
          <Camera className="w-5 h-5" aria-hidden="true" />
          <span className="text-[10px] font-medium mt-0.5 whitespace-nowrap">Photos</span>
        </a>
        <a
          href="#films"
          className={`flex flex-col items-center justify-center min-h-[44px] rounded-lg transition-colors ${
            activeSection === 'films' ? 'text-[#D4A853]' : 'text-[#A1A1AA] hover:text-white'
          }`}
        >
          <Film className="w-5 h-5" aria-hidden="true" />
          <span className="text-[10px] font-medium mt-0.5 whitespace-nowrap">Films</span>
        </a>
        <a
          href="#about"
          className={`flex flex-col items-center justify-center min-h-[44px] rounded-lg transition-colors ${
            activeSection === 'about' ? 'text-[#D4A853]' : 'text-[#A1A1AA] hover:text-white'
          }`}
        >
          <User className="w-5 h-5" aria-hidden="true" />
          <span className="text-[10px] font-medium mt-0.5 whitespace-nowrap">About</span>
        </a>
        <a
          href="#contact"
          className={`flex flex-col items-center justify-center min-h-[44px] rounded-lg transition-colors ${
            activeSection === 'contact' ? 'text-[#D4A853]' : 'text-[#A1A1AA] hover:text-white'
          }`}
        >
          <Mail className="w-5 h-5" aria-hidden="true" />
          <span className="text-[10px] font-medium mt-0.5 whitespace-nowrap">Contact</span>
        </a>
      </nav>
    </>
  );
}

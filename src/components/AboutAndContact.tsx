import { useState } from 'react';
import { Check } from 'lucide-react';

export function AboutAndContact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email, and project brief.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <>
      {/* About & Equipment Monograph */}
      <section id="about" className="py-12 md:py-20 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#A1A1AA] mb-2">03. Practice & Kit</p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F4] text-balance">
              Built for Quiet Light and Deliberate Pacing.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-base text-[#D4D4D8] leading-relaxed">
              Nolan Vance is a director of photography and visual archivist working between Zurich
              and Tokyo. Projects span architectural monographs, documentary portraiture, and
              commercial short films mastered in high dynamic range.
            </p>

            <div className="pt-4 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
              <div>
                <p className="text-xs text-[#71717A] mb-1">Still Bodies</p>
                <p className="text-[#F5F5F4] font-medium">Leica M11 Monochrom</p>
                <p className="text-xs text-[#A1A1AA] mt-0.5">Hasselblad X2D 100C</p>
              </div>
              <div>
                <p className="text-xs text-[#71717A] mb-1">Cinema Package</p>
                <p className="text-[#F5F5F4] font-medium">ARRI Alexa Mini LF</p>
                <p className="text-xs text-[#A1A1AA] mt-0.5">Atlas Orion Anamorphic</p>
              </div>
              <div>
                <p className="text-xs text-[#71717A] mb-1">Representation</p>
                <p className="text-[#F5F5F4] font-medium">Editorial & Commercial</p>
                <p className="text-xs text-[#A1A1AA] mt-0.5">Worldwide Assignments</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 md:py-20 pb-24 md:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#A1A1AA] mb-2">04. Inquiries</p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F4] text-balance">
              Commission a Shoot or Print Edition.
            </h2>
            <p className="text-sm text-[#A1A1AA] mt-4 leading-relaxed max-w-sm">
              Available for editorial commissions, cinema cinematography, and archival pigment
              prints.
            </p>
            <p className="mt-6 text-sm font-mono text-[#D4A853]">
              studio@nolanvance.example
            </p>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-6 rounded-2xl bg-[#0B0B0D] border border-white/[0.1]">
                <div className="flex items-center gap-2 text-[#D4A853] mb-2">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span className="text-sm font-medium">Inquiry Received</span>
                </div>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  Thank you for reaching out. Your project brief has been logged and the studio
                  typically responds within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 min-h-[44px] px-4 py-2 text-xs font-medium text-[#F5F5F4] border border-white/[0.12] rounded-xl hover:border-[#D4A853] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#0B0B0D] border border-white/[0.12] rounded-xl text-[#F5F5F4] placeholder-[#52525B] focus:outline-none focus:border-[#D4A853]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@studio.com"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#0B0B0D] border border-white/[0.12] rounded-xl text-[#F5F5F4] placeholder-[#52525B] focus:outline-none focus:border-[#D4A853]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-brief" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                    Project Brief
                  </label>
                  <textarea
                    id="contact-brief"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share shoot dates, location, or print inquiries..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0B0B0D] border border-white/[0.12] rounded-xl text-[#F5F5F4] placeholder-[#52525B] focus:outline-none focus:border-[#D4A853]"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs text-red-400">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="min-h-[44px] px-6 py-2.5 text-sm font-medium bg-[#F5F5F4] hover:bg-white text-[#050505] rounded-xl transition-colors"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.08] py-8 pb-24 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#71717A]">
          <p>© {new Date().getFullYear()} Nolan Vance Studio. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#photography" className="hover:text-[#F5F5F4] transition-colors">
              Photography
            </a>
            <a href="#films" className="hover:text-[#F5F5F4] transition-colors">
              Films
            </a>
            <a href="#contact" className="hover:text-[#F5F5F4] transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

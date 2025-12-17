import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-charcoal border-t border-brand-smoke/10 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="font-display text-3xl text-brand-cream">
              E<span className="text-rose-400">.</span>
            </Link>
            <p className="mt-4 text-brand-smoke text-sm max-w-xs italic">
              Private escort services for discerning gentlemen seeking intimate encounters and unforgettable pleasures.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-rose-400 font-medium mb-4">Explore</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/gallery" className="text-brand-smoke hover:text-rose-300 text-sm transition-colors">
                  My Gallery
                </Link>
              </li>
              <li>
                <Link href="/booking" className="text-brand-smoke hover:text-rose-300 text-sm transition-colors">
                  Book Me
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-rose-400 font-medium mb-4">Get in Touch</h4>
            <p className="text-brand-smoke text-sm italic">
              For private inquiries and booking requests
            </p>
            <a
              href="mailto:booking@example.com"
              className="text-rose-300 hover:text-rose-400 text-sm transition-colors"
            >
              booking@example.com
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-rose-900/20 text-center text-brand-smoke text-sm">
          <p className="italic">&copy; {currentYear} All rights reserved. By private appointment only.</p>
        </div>
      </div>
    </footer>
  );
}

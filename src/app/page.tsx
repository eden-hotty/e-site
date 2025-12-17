import Link from 'next/link';
import { ArrowRight, Calendar, Shield, Heart, Flame } from 'lucide-react';
import { Button } from '@/components/ui';

export default function HomePage() {
  return (
    <div className="page-padding">
      {/* Hero Section */}
      <section className="section-container min-h-[80vh] flex flex-col justify-center">
        <div className="max-w-3xl">
          <p className="text-rose-400 text-sm tracking-[0.3em] uppercase mb-4">
            Private Escort Services
          </p>
          <h1 className="font-display text-5xl md:text-7xl text-brand-cream leading-tight mb-6">
            Pleasure
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-pink-300">& Desire</span>
            <br />
            Await
          </h1>
          <p className="text-brand-cream/70 text-lg md:text-xl max-w-xl mb-8 italic">
            An exclusive companion experience for discerning gentlemen.
            Intimate encounters, sensual evenings, and unforgettable moments
            tailored to your deepest desires.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/booking">
              <Button size="lg" className="group bg-rose-600 hover:bg-rose-500 border-rose-500">
                Book Your Fantasy
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/gallery">
              <Button variant="outline" size="lg" className="border-rose-500/50 hover:border-rose-400 hover:bg-rose-500/10">
                See More of Me
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-container py-24 border-t border-rose-900/20">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl text-brand-cream mb-4">
            The Girlfriend You Deserve
          </h2>
          <p className="text-brand-smoke max-w-2xl mx-auto italic">
            Every encounter is handled with care, passion, and absolute discretion.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 rounded-sm bg-gradient-to-br from-brand-graphite/30 to-rose-950/20 border border-rose-900/20 hover:border-rose-500/30 transition-colors">
            <div className="w-12 h-12 rounded-sm bg-rose-500/10 flex items-center justify-center mb-6">
              <Calendar className="w-6 h-6 text-rose-400" />
            </div>
            <h3 className="font-display text-xl text-brand-cream mb-3">
              Your Schedule, Your Rules
            </h3>
            <p className="text-brand-smoke text-sm">
              From a quick rendezvous to overnight stays and travel companionship.
              I adapt to your needs and desires.
            </p>
          </div>

          <div className="p-8 rounded-sm bg-gradient-to-br from-brand-graphite/30 to-rose-950/20 border border-rose-900/20 hover:border-rose-500/30 transition-colors">
            <div className="w-12 h-12 rounded-sm bg-rose-500/10 flex items-center justify-center mb-6">
              <Shield className="w-6 h-6 text-rose-400" />
            </div>
            <h3 className="font-display text-xl text-brand-cream mb-3">
              Absolute Discretion
            </h3>
            <p className="text-brand-smoke text-sm">
              Your secrets are safe with me. Complete privacy, no traces,
              no questions. What happens between us stays between us.
            </p>
          </div>

          <div className="p-8 rounded-sm bg-gradient-to-br from-brand-graphite/30 to-rose-950/20 border border-rose-900/20 hover:border-rose-500/30 transition-colors">
            <div className="w-12 h-12 rounded-sm bg-rose-500/10 flex items-center justify-center mb-6">
              <Flame className="w-6 h-6 text-rose-400" />
            </div>
            <h3 className="font-display text-xl text-brand-cream mb-3">
              Unforgettable Experiences
            </h3>
            <p className="text-brand-smoke text-sm">
              From sensual GFE to wild fantasies, I offer a range of experiences
              designed to leave you breathless and wanting more.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-container py-24">
        <div className="relative overflow-hidden rounded-sm bg-gradient-to-br from-brand-graphite to-rose-950/50 border border-rose-900/30 p-12 md:p-16">
          <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl" />
          <div className="relative z-10 max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-5 h-5 text-rose-400" />
              <span className="text-rose-400 text-sm uppercase tracking-wider">Make It Happen</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl text-brand-cream mb-4">
              Ready to Indulge?
            </h2>
            <p className="text-brand-cream/70 mb-8 italic">
              Don&apos;t just fantasize. Choose your experience, pick your date,
              and let me show you what true pleasure feels like.
            </p>
            <Link href="/booking">
              <Button size="lg" className="group bg-rose-600 hover:bg-rose-500 border-rose-500">
                Book Me Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

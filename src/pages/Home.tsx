import { Link } from 'react-router-dom';
import { Gem, Package, TrendingUp, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden bg-[#080808] text-white px-6 py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#64101e_0%,transparent_55%)]" />

        <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-12">
          <div>
            <p className="text-[#d4af37] uppercase tracking-[0.3em] text-xs mb-6">
              The Art of Brilliance
            </p>

            <h1 className="text-6xl md:text-8xl font-normal leading-tight">
              Diamonds.
              <span className="block text-[#d4af37]">Redefined.</span>
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed mt-6 mb-10 max-w-lg">
              An exclusive platform for diamond inventory, live sales,
              and exceptional business management.
            </p>

            <Link
              to="/dashboard"
              className="inline-flex items-center gap-4 bg-[#b5122b] hover:bg-[#850d20] px-8 py-4 uppercase tracking-widest text-sm"
            >
              Enter DiamondLive <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative flex items-center justify-center min-h-80">
            <div className="absolute w-64 h-64 bg-[#d4af37]/10 blur-3xl rounded-full" />
            <div className="absolute w-72 h-72 border border-[#d4af37]/20 rotate-45" />
            <div className="absolute w-60 h-60 border border-[#d4af37]/30 rotate-45" />

            <img
              src="/diamonds/round.jpg"
              alt="Brilliant cut diamond"
              className="relative w-full max-w-md object-contain drop-shadow-[0_0_40px_#d4af3730]"
            />

            <Sparkles className="absolute top-8 right-16 text-[#d4af37]" size={30} />
            <Sparkles className="absolute bottom-8 left-16 text-[#d4af37]" size={22} />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <p className="text-center text-blue-500 uppercase tracking-[0.3em] text-xs mb-4">
          Excellence in Every Detail
        </p>

        <h2 className="text-center text-4xl font-normal mb-12">
          Your Business. Beautifully Managed.
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Package,
              title: 'The Collection',
              description: 'Discover, organize, and manage your entire diamond inventory.',
            },
            {
              icon: TrendingUp,
              title: 'Live Sales',
              description: 'Track every transaction and watch your business grow.',
            },
            {
              icon: ShieldCheck,
              title: 'Exclusive Access',
              description: 'Secure access tailored to administrators and employees.',
            },
          ].map(({ icon: Icon, title, description }, index) => (
            <div
              key={title}
              className="group bg-white dark:bg-slate-800 border border-blue-500/30 p-8 hover:-translate-y-1 transition-all duration-300"
            >
              <p className="text-blue-500 text-xs tracking-widest mb-6">
                0{index + 1}
              </p>

              <Icon size={36} strokeWidth={1} className="text-blue-500 mb-5" />

              <h2 className="text-2xl mb-3">{title}</h2>

              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-[#080808] border-t border-[#d4af37]/30 text-center py-10">
        <Gem className="mx-auto text-[#d4af37] mb-3" />
        <p className="text-[#d4af37] uppercase tracking-[0.4em]">
          DiamondLive
        </p>
        <p className="text-gray-500 text-xs mt-4">
          Where brilliance meets business.
        </p>
      </footer>
    </div>
  );
}
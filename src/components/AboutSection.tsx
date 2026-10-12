import { Leaf, Sprout, ShieldCheck, Target, ArrowUpRight } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Story & Mission */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-mint text-brand-forest text-xs font-semibold border border-brand-leaf/20">
              <Leaf className="w-3.5 h-3.5 text-brand-leaf" />
              <span>About Vilai Edge</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-forest tracking-tight">
              Cultivating Sustainable Solutions Through Intelligent Farm Robotics
            </h2>

            <p className="text-charcoal-700 text-base sm:text-lg leading-relaxed">
              At <strong className="text-brand-forest font-semibold">Vilai Edge</strong>, we are dedicated to transforming commercial poultry farming through practical, technology-driven automation. Our mission is to engineer robust agricultural robotics that bridge the critical gap between intensive farm operations and reliable animal welfare oversight.
            </p>

            <p className="text-charcoal-600 text-base leading-relaxed">
              Modern poultry production across India and global agricultural corridors faces mounting challenges: rising ambient summer temperatures, long multi-tier cage aisles, and shrinking farm labour availability. We develop field-hardened autonomous platforms like <strong>Feather Vision</strong> that bring high-frequency observation and edge intelligence directly to farm aisles—helping poultry producers protect flock welfare, streamline operations, and build a more resilient agricultural future.
            </p>

            {/* Core Values / Commitments */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-brand-pale border border-brand-mint">
                <Sprout className="w-6 h-6 text-brand-leaf mb-2" />
                <h3 className="font-bold text-sm text-brand-forest">Sustainable AgTech</h3>
                <p className="text-xs text-charcoal-600 mt-1">Resource-efficient robotics promoting timely care and flock resilience.</p>
              </div>

              <div className="p-4 rounded-xl bg-brand-pale border border-brand-mint">
                <Target className="w-6 h-6 text-brand-leaf mb-2" />
                <h3 className="font-bold text-sm text-brand-forest">Edge Autonomy</h3>
                <p className="text-xs text-charcoal-600 mt-1">Dependable offline inference designed specifically for agricultural sheds.</p>
              </div>

              <div className="p-4 rounded-xl bg-brand-pale border border-brand-mint">
                <ShieldCheck className="w-6 h-6 text-brand-leaf mb-2" />
                <h3 className="font-bold text-sm text-brand-forest">Evidence-First</h3>
                <p className="text-xs text-charcoal-600 mt-1">Farmer alerts with photographic proof and aisle locations, not guesswork.</p>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Brand Card */}
          <div className="lg:col-span-5">
            <div className="relative bg-gradient-to-br from-brand-forest to-brand-dark rounded-3xl p-8 sm:p-10 text-white shadow-elevated overflow-hidden">
              {/* Background leaf watermark */}
              <div className="absolute -right-12 -bottom-12 w-64 h-64 opacity-10 pointer-events-none">
                <img src="/vilai-edge-icon.png" alt="" className="w-full h-full object-contain filter invert" />
              </div>

              <div className="relative z-10 space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-white p-2.5 shadow-md flex items-center justify-center">
                  <img src="/vilai-edge-icon.png" alt="Vilai Edge Leaf" className="w-full h-full object-contain" />
                </div>

                <div>
                  <div className="text-brand-lime text-xs font-mono uppercase font-bold tracking-wider">
                    Our Philosophy
                  </div>
                  <h3 className="text-2xl font-bold mt-1 text-white">
                    “Cultivating Sustainable Solutions”
                  </h3>
                </div>

                <p className="text-brand-mint/90 text-sm leading-relaxed">
                  We believe agricultural innovation must be practical for farm floor reality. By combining rugged autonomous mechanics with intelligent edge screening, Vilai Edge empowers growers to monitor thousands of birds with ease, consistency, and precision.
                </p>

                <div className="pt-4 border-t border-white/15 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/70">Flagship Platform</span>
                    <span className="font-bold text-brand-lime font-mono">Feather Vision™ Rover</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/70">Primary Market Focus</span>
                    <span className="font-bold text-white font-mono">Commercial Layer & Tier Farms</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/70">Engineering Base</span>
                    <span className="font-bold text-white font-mono">India AgTech Ecosystem</span>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="#feather-vision"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-brand-lime hover:text-white transition-colors group"
                  >
                    <span>Discover our technology pipeline</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

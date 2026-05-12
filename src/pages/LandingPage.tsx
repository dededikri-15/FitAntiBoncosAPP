import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Play, Zap, ArrowRight, Activity, Wallet, ChefHat, ShieldCheck } from 'lucide-react';

export function LandingPage({ onStart }: { onStart: () => void }) {
  const { t } = useTranslation();

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0 -z-10 bg-slate-950">
        <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full bg-orange-500/10 blur-[120px]" />
      </div>

      <nav className="flex items-center justify-between px-8 py-6 backdrop-blur-md bg-slate-950/20 sticky top-0 z-50 border-b border-slate-800/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-400 rounded-xl flex items-center justify-center text-slate-900 shadow-lg shadow-emerald-400/20">
            <Zap className="w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-white font-display">
            Fit<span className="text-emerald-400">Anti</span>Boncos
          </span>
        </div>
        <div className="flex items-center gap-6">
          <LanguageSwitcher />
          <Button onClick={onStart} className="bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black px-8 h-12 rounded-xl shadow-lg shadow-emerald-400/20 transition-all hover:scale-105 active:scale-95 uppercase tracking-widest text-xs">
            {t('landing.cta')}
          </Button>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-24">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 space-y-10"
          >
            <h1 className="text-7xl lg:text-9xl font-black leading-tight lg:leading-[1.3] tracking-tighter font-display uppercase italic text-white flex flex-col gap-6">
              {t('landing.title').split(' ').map((word, i) => (
                <span key={i} className={word === 'Murah' || word === 'Expensive' ? 'text-orange-400' : 'text-white'}>
                  {word}
                </span>
              ))}
            </h1>
            <p className="text-lg text-slate-400 max-w-lg leading-relaxed font-medium">
              {t('landing.subtitle')}
            </p>
            <div className="flex items-center gap-6 pt-4">
              <Button 
                onClick={onStart}
                size="lg" 
                className="h-20 px-12 text-xl rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black flex items-center gap-4 transition-all hover:gap-6 shadow-2xl shadow-emerald-400/20 uppercase tracking-tighter italic"
              >
                {t('landing.cta')} <ArrowRight className="w-8 h-8" />
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="relative w-full aspect-square max-w-xl mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400/20 to-orange-400/20 rounded-[50px] blur-[120px] animate-pulse" />
              <div className="relative rounded-[60px] overflow-hidden w-full h-full border border-slate-800 p-12 bg-slate-950 shadow-2xl flex flex-col items-center justify-center">
                  {/* Grid Background */}
                  <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#334155 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                  
                  <div className="relative z-10 w-full h-full flex flex-col items-center justify-center gap-12">
                    {/* Central Pulse */}
                    <div className="relative">
                        <motion.div 
                          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
                          transition={{ duration: 3, repeat: Infinity }}
                          className="absolute -inset-10 bg-emerald-400 rounded-full blur-3xl opacity-20"
                        />
                        <div className="w-48 h-48 bg-slate-900 border-2 border-emerald-400/30 rounded-full flex items-center justify-center relative shadow-[0_0_50px_rgba(52,211,153,0.1)]">
                          <Activity className="w-20 h-20 text-emerald-400" />
                          {/* Orbital Elements */}
                          <motion.div 
                            animate={{ rotate: 360 }}
                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0"
                          >
                              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 w-4 h-4 bg-emerald-400 rounded-full shadow-[0_0_15px_rgba(52,211,153,0.5)]" />
                          </motion.div>
                        </div>
                    </div>

                    <div className="space-y-6 text-center">
                        <div className="flex items-center gap-2 justify-center mb-2">
                          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          <span className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.5em] italic">Analisis Nutrisi Live</span>
                        </div>
                        <h2 className="text-4xl font-black font-display text-white leading-none uppercase italic tracking-tighter">
                          Dashboard <span className="text-emerald-400">Pintar</span>
                        </h2>
                        <div className="flex gap-1 justify-center">
                          {Array(5).fill(0).map((_, i) => (
                              <div key={i} className="w-8 h-1 bg-slate-800 rounded-full overflow-hidden">
                                <motion.div 
                                  initial={{ x: '-100%' }}
                                  animate={{ x: '100%' }}
                                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                                  className="h-full w-full bg-emerald-400"
                                />
                              </div>
                          ))}
                        </div>
                    </div>
                  </div>
                  
                  {/* Scanning Effect */}
                  <motion.div 
                    animate={{ y: ['-100%', '200%'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-x-0 h-40 bg-gradient-to-b from-transparent via-emerald-400/10 to-transparent pointer-events-none z-20"
                  />
              </div>
              {/* Floating Cards */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 bg-slate-900/80 backdrop-blur-xl border border-slate-800 p-4 rounded-2xl shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-500 rounded-lg">
                    <Zap className="text-slate-950 w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase font-bold tracking-widest">Protein</div>
                    <div className="text-xl font-bold">120g / day</div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-10 -left-10 bg-slate-900/80 backdrop-blur-xl border border-slate-800 p-4 rounded-2xl shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-500 rounded-lg">
                    <Wallet className="text-slate-950 w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase font-bold tracking-widest">Budget</div>
                    <div className="text-xl font-bold">Rp 20k / day</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Feature Sections */}
        <div className="mt-40 grid md:grid-cols-3 gap-8">
          {[
            { Lucide: ChefHat, title: 'landing.feature1', desc: 'landing.feature1Desc', color: 'emerald' },
            { Lucide: Wallet, title: 'landing.feature2', desc: 'landing.feature2Desc', color: 'orange' },
            { Lucide: ShieldCheck, title: 'landing.feature3', desc: 'landing.feature3Desc', color: 'blue' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group p-8 rounded-3xl bg-slate-900/50 border border-slate-800/50 hover:border-emerald-500/30 transition-all cursor-default"
            >
              <div className={`p-4 rounded-2xl inline-block mb-6 bg-${feature.color}-500 group-hover:scale-110 transition-transform`}>
                <feature.Lucide className="text-slate-950 w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-3">{t(feature.title)}</h3>
              <p className="text-slate-400 leading-relaxed">
                {t(feature.desc)}
              </p>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}

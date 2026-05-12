import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  User, 
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider
} from 'firebase/auth';
import { auth, saveUserProfile } from '@/services/firebaseService';
import { ChefHat, ArrowRight, ArrowLeft, Target, Activity, Wallet, User as UserIcon, Mail, Lock, UserPlus, LogIn, Home, Flame, Zap } from 'lucide-react';

export function OnboardingPage({ user, onBack, onComplete }: { user: User | null, onBack: () => void, onComplete: (data: any) => void }) {
  const { t } = useTranslation();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: user?.displayName || '',
    age: '',
    height: '',
    weight: '',
    goal: '',
    activity: '',
    budget: 30000,
  });

  const goals = ['diet', 'bulking', 'maintenance', 'healthy'];
  const activities = ['gym', 'running', 'futsal', 'badminton', 'active', 'casual'];

  const handleNext = () => setStep(s => s + 1);
  const handlePrev = () => {
    if (step === 1) {
      onBack();
    } else {
      setStep(s => s - 1);
    }
  };

  const handleSubmit = async () => {
    const userId = user?.uid || `demo-${Math.random().toString(36).substr(2, 9)}`;
    const finalData = {
      ...formData,
      uid: userId,
      age: parseInt(formData.age) || 25,
      height: parseInt(formData.height) || 170,
      weight: parseInt(formData.weight) || 60,
      isDemo: !user,
      createdAt: new Date().toISOString()
    };
    await saveUserProfile(userId, finalData);
    onComplete(finalData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-950 font-sans">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_10%,rgba(52,211,153,0.08),transparent_50%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_80%,rgba(251,146,60,0.05),transparent_40%)]" />

      <motion.div 
        layout
        className="w-full max-w-xl bg-slate-900/40 backdrop-blur-3xl border border-slate-800 rounded-[40px] overflow-hidden shadow-2xl relative"
      >
        <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-900">
           <motion.div className="h-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]" initial={{ width: 0 }} animate={{ width: `${(step / 3) * 100}%` }} transition={{ type: "spring", stiffness: 50, damping: 20 }} />
        </div>
        
        <div className="p-10 md:p-14">
          {/* Header */}
          <div className="flex items-center justify-between mb-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-400 rounded-xl flex items-center justify-center text-slate-900 shadow-lg shadow-emerald-400/20">
                <Zap className="w-6 h-6" />
              </div>
              <h1 className="text-xl font-bold tracking-tight text-white font-display">Fit<span className="text-emerald-400">Anti</span>Boncos</h1>
            </div>
            <div className="flex items-center gap-4">
              <LanguageSwitcher />
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Step {step} / 3</span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-10"
              >
                <div className="space-y-2">
                  <h2 className="text-4xl font-black font-display tracking-tight uppercase italic leading-none">{t('onboarding.step1Title')}</h2>
                  <p className="text-slate-400 font-medium">{t('onboarding.setupIntro') || 'Beri tahu kami sedikit tentang profil fisikmu.'}</p>
                </div>
                <div className="grid gap-8">
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{t('onboarding.labels.name')}</Label>
                    <Input 
                      placeholder="Joni Doe"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="h-14 bg-slate-950/50 border-slate-800 rounded-2xl px-6 font-bold text-lg focus:border-emerald-400 transition-colors"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { key: 'age', label: t('onboarding.labels.age'), placeholder: '21' },
                      { key: 'height', label: t('onboarding.labels.height'), placeholder: '170' },
                      { key: 'weight', label: t('onboarding.labels.weight'), placeholder: '65' }
                    ].map((field) => (
                      <div key={field.key} className="space-y-3">
                        <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{field.label}</Label>
                        <Input 
                          type="number"
                          placeholder={field.placeholder}
                          value={formData[field.key as keyof typeof formData] as string}
                          onChange={e => setFormData({ ...formData, [field.key]: e.target.value })}
                          className="h-14 bg-slate-950/50 border-slate-800 rounded-2xl px-4 font-bold text-lg md:text-xl text-center focus:border-emerald-400 transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex gap-4">
                  <Button onClick={handlePrev} variant="ghost" className="flex-1 h-16 rounded-2xl border-slate-800 text-slate-500 font-black uppercase tracking-widest text-[10px]">
                    <ArrowLeft className="mr-2 w-4 h-4" /> {t('onboarding.btns.backHome')}
                  </Button>
                  <Button onClick={handleNext} className="flex-[2] h-16 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black shadow-lg shadow-emerald-400/20 text-lg uppercase tracking-widest" disabled={!formData.name || !formData.age}>
                    {t('onboarding.btns.next')} <ArrowRight className="ml-2 w-6 h-6" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-10"
              >
                <div className="space-y-2">
                  <h2 className="text-4xl font-black font-display tracking-tight uppercase italic leading-none">{t('onboarding.step2Title')}</h2>
                  <p className="text-slate-400 font-medium">{t('onboarding.goalIntro') || 'Pilih target tubuh dan aktivitas rutinmu.'}</p>
                </div>
                <div className="grid gap-10">
                   <div className="space-y-4">
                    <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{t('onboarding.labels.goal')}</Label>
                    <div className="grid grid-cols-2 gap-4">
                      {goals.map(g => (
                        <button
                          key={g}
                          onClick={() => setFormData({ ...formData, goal: g })}
                          className={`p-6 rounded-2xl border-2 font-black font-display uppercase tracking-tighter italic transition-all text-lg ${formData.goal === g ? 'bg-emerald-400 border-emerald-400 text-slate-950 shadow-lg shadow-emerald-400/20' : 'bg-slate-950/50 border-slate-800 text-slate-500 hover:border-emerald-400/50'}`}
                        >
                          {t(`onboarding.goals.${g}`)}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{t('onboarding.labels.activity')}</Label>
                    <div className="grid grid-cols-3 gap-3">
                      {activities.map(a => (
                        <button
                          key={a}
                          onClick={() => setFormData({ ...formData, activity: a })}
                          className={`p-4 rounded-xl border font-bold transition-all text-xs uppercase tracking-widest ${formData.activity === a ? 'bg-emerald-400 border-emerald-400 text-slate-950' : 'bg-slate-950/50 border-slate-800 text-slate-500 hover:border-emerald-400/50'}`}
                        >
                          {t(`onboarding.activities.${a}`)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                   <Button onClick={handlePrev} variant="ghost" className="flex-1 h-16 rounded-2xl border-slate-800 text-slate-500 font-black uppercase tracking-widest text-[10px]">
                    <ArrowLeft className="mr-2 w-4 h-4" /> {t('onboarding.btns.back')}
                  </Button>
                  <Button onClick={handleNext} className="flex-[2] h-16 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black shadow-lg shadow-emerald-400/20 uppercase tracking-widest" disabled={!formData.goal || !formData.activity}>
                    {t('onboarding.btns.next')} <ArrowRight className="ml-2 w-6 h-6" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-12"
              >
                <div className="space-y-4 text-center">
                  <div className="mx-auto w-24 h-24 bg-emerald-400/10 rounded-[32px] flex items-center justify-center mb-8 border border-emerald-400/20 shadow-2xl">
                    <Wallet className="text-emerald-400 w-12 h-12" />
                  </div>
                  <h2 className="text-5xl font-black font-display tracking-tight uppercase italic leading-none">{t('onboarding.step3Title')}</h2>
                  <p className="text-slate-400 font-medium">{t('onboarding.budgetIntro') || 'Atur budget makan harian yang ingin kamu habiskan.'}</p>
                </div>
                
                <div className="space-y-12 px-6">
                  <div className="text-center space-y-4">
                    <div className="relative group">
                      <span className="absolute left-8 top-1/2 -translate-y-1/2 text-emerald-400/30 font-black font-display text-4xl select-none">Rp</span>
                      <Input 
                        type="number"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: parseInt(e.target.value) || 0 })}
                        className="h-24 w-full bg-slate-950/50 border-slate-800 rounded-[28px] text-center text-4xl md:text-5xl font-black text-emerald-400 font-display pl-24 pr-8 focus:border-emerald-400 transition-all shadow-inner [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                    </div>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]">{t('onboarding.budgetInputLabel') || 'enter budget per day'}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                   <Button onClick={handlePrev} variant="ghost" className="flex-1 h-16 rounded-2xl border-slate-800 text-slate-500 font-black uppercase tracking-widest text-[10px]">
                    <ArrowLeft className="mr-2 w-4 h-4" /> {t('onboarding.btns.back')}
                  </Button>
                  <Button onClick={handleSubmit} className="flex-[2] h-16 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black shadow-2xl shadow-emerald-400/40 uppercase tracking-widest italic">
                    {t('onboarding.btns.launch')}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { WorkoutTimer } from '@/components/WorkoutTimer';
import { cn } from '@/lib/utils';
import { Zap, Wallet, Home, User as UserIcon, Flame, ChefHat, AlertTriangle, CheckCircle2, TrendingUp, Dumbbell, Plus, X, ListTodo, History, Trash2, Droplets } from 'lucide-react';

import { generateMealRecommendations, GeneratedMeal } from '@/services/geminiService';
import { getDailyLogs, saveDailyLog, deleteDailyLog, auth } from '@/services/firebaseService';

export function DashboardPage({ userData, onSignOut }: { userData: any, onSignOut?: () => void }) {
  const { t, i18n } = useTranslation();
  const [meals, setMeals] = useState<GeneratedMeal[]>([]);
  const [selectedMeals, setSelectedMeals] = useState<string[]>([]);
  const [loadingMeals, setLoadingMeals] = useState(true);
  const [logs, setLogs] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [survivalMode, setSurvivalMode] = useState(userData.budget < 20000);
  const [workoutMode, setWorkoutMode] = useState(userData.activity === 'gym' || userData.activity === 'running');
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [expenseName, setExpenseName] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');
  const [showAddWorkout, setShowAddWorkout] = useState(false);
  const [workoutType, setWorkoutType] = useState<string | null>(null);
  const [waterCount, setWaterCount] = useState(0);


  const handleSignOut = () => {
    if (onSignOut) {
      onSignOut();
    } else {
      auth.signOut();
    }
  };

  useEffect(() => {
    const fetchContent = async () => {
      setLoadingMeals(true);
      const modifiedData = {
        ...userData,
        budget: survivalMode ? Math.min(userData.budget, 15000) : userData.budget,
        isSurvival: survivalMode,
        isWorkout: workoutMode
      };
      const m = await generateMealRecommendations(modifiedData, i18n.language);
      setMeals(m);
      setLoadingMeals(false);

      const l = await getDailyLogs(userData.uid);
      setLogs(l);

      // Set initial workout type from today's logs
      const todayWorkout = l.find(log => 
        log.type === 'workout' && 
        new Date(log.date).toDateString() === new Date().toDateString()
      );
      if (todayWorkout) {
        setWorkoutType(todayWorkout.name);
      }
    };
    fetchContent();
  }, [userData, i18n.language, survivalMode, workoutMode]);

  const handleAddExpense = async () => {
    if (!expenseName || !expenseAmount) return;
    const dateStr = new Date().toISOString();
    const newLog = {
      uid: userData.uid,
      name: expenseName,
      cost: parseInt(expenseAmount),
      date: dateStr,
      type: 'manual'
    };
    await saveDailyLog(userData.uid, dateStr, newLog);
    setLogs([newLog, ...logs]);
    setExpenseName('');
    setExpenseAmount('');
    setShowAddExpense(false);
  };

  const handleLogWorkout = async (type: string) => {
    const dateStr = new Date().toISOString();
    const newLog = {
      uid: userData.uid,
      name: `${type}`,
      cost: 0,
      date: dateStr,
      type: 'workout'
    };
    await saveDailyLog(userData.uid, dateStr, newLog);
    setLogs([newLog, ...logs]);
    setWorkoutType(type);
    setShowAddWorkout(false);
  };

  const handleDeleteLog = async (logId: string) => {
    await deleteDailyLog(userData.uid, logId);
    setLogs(logs.filter(l => l.date !== logId));
  };

  const spentToday = logs.filter(l => new Date(l.date).toDateString() === new Date().toDateString()).reduce((acc, curr) => acc + curr.cost, 0);
  const budgetRemaining = (userData?.budget || 0) - spentToday;
  const budgetPercentage = Math.min((spentToday / (userData?.budget || 1)) * 100, 100);

  return (
    <div className="flex h-screen bg-slate-950 font-sans text-slate-50 overflow-hidden">
      {/* Left Sidebar */}
      <aside className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col p-6 shrink-0 relative z-20 shadow-2xl">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-emerald-400 rounded-xl flex items-center justify-center text-slate-900 shadow-lg shadow-emerald-400/20">
            <Zap className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white font-display">Fit<span className="text-emerald-400">Anti</span>Boncos</h1>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto custom-scrollbar">
          {[
            { icon: Home, label: t('dashboard.nav.overview'), id: 'overview' },
            { icon: Zap, label: t('dashboard.nav.meals'), id: 'meals' },
            { icon: Wallet, label: t('dashboard.nav.finance'), id: 'finance' },
            { icon: Dumbbell, label: t('dashboard.nav.workout'), id: 'workout' },
          ].map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "px-4 py-3 rounded-xl flex items-center gap-3 font-bold cursor-pointer transition-all",
                activeTab === item.id 
                  ? 'bg-emerald-400/10 text-emerald-400 shadow-[inset_0_0_10px_rgba(52,211,153,0.1)]' 
                  : 'text-slate-500 hover:bg-slate-800/50 hover:text-slate-300'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-sm tracking-tight">{item.label}</span>
            </div>
          ))}
          
          <div className="pt-8 mb-4 border-t border-slate-800/50">
             <WorkoutTimer />
          </div>
        </nav>

        <div className="mt-auto space-y-4 pt-6 border-t border-slate-800">
          <div className="p-4 bg-slate-950/50 rounded-2xl border border-slate-800/50 shadow-inner">
            <div className="text-[10px] text-slate-500 uppercase tracking-widest font-black mb-2">{t('dashboard.budgetBalance')}</div>
            <div className="text-lg font-black text-white font-display">Rp{(userData?.budget || 0).toLocaleString()} <span className="text-xs font-normal text-slate-600">/ day</span></div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full mt-3 overflow-hidden">
              <div className="w-[75%] h-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.5)] transition-all duration-1000"></div>
            </div>
            <div className="text-[10px] text-emerald-400 mt-2 font-bold italic">Rp5.000 {t('dashboard.remaining')}</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-emerald-400 overflow-hidden bg-slate-700 shrink-0">
               <img src={userData.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.name}`} alt="avatar" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-black text-white leading-none truncate">{userData.name}</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter truncate mt-1">{t(`onboarding.goals.${userData.goal}`)} Mode</p>
            </div>
            <LanguageSwitcher />
          </div>
          <Button variant="ghost" className="w-full text-slate-600 hover:text-red-400 text-[10px] h-6 font-black uppercase tracking-[0.2em]" onClick={handleSignOut}>{t('dashboard.signOut')}</Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-20 border-b border-slate-800 px-8 flex items-center justify-between bg-slate-950/80 backdrop-blur-xl shrink-0 sticky top-0 z-10 shadow-sm transition-all">
          <div className="flex items-center gap-4">
            <div>
              <h2 className="text-lg font-bold text-white font-display tracking-tight">{t('dashboard.welcome')}, <span className="text-emerald-400 italic">{userData.name}!</span></h2>
              <div className="flex items-center gap-3">
                <p className="text-[9px] text-slate-500 uppercase tracking-[0.3em] font-black">{new Date().toLocaleDateString(i18n.language === 'id' ? 'id-ID' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                {workoutType && (
                  <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 text-[8px] font-black uppercase tracking-[0.2em] px-2 py-0 h-4 animate-in fade-in zoom-in">
                    <Dumbbell className="w-2 h-2 mr-1" /> {workoutType} LOGGED
                  </Badge>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 bg-slate-900 shadow-inner px-4 py-2 rounded-xl border border-slate-800">
              <div className="text-right">
                <p className="text-[10px] font-black leading-none text-emerald-400 uppercase tracking-widest">{userData.activity.toUpperCase()}</p>
                <p className="text-[10px] text-slate-500 font-black mt-1">{userData.goal.toUpperCase()}</p>
              </div>
              <div className="w-px h-6 bg-slate-800"></div>
              <Zap className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {activeTab === 'overview' && (
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Left Column */}
              <div className="flex-[1.5] space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                  <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl flex flex-col items-center justify-center text-center shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1 bg-emerald-400/20 group-hover:bg-emerald-400 transition-colors"></div>
                    <div className="relative w-24 h-24 mb-4">
                      <svg className="w-full h-full -rotate-90">
                        <circle cx="48" cy="48" r="44" fill="none" className="stroke-slate-800" strokeWidth="6"></circle>
                        <motion.circle 
                          initial={{ strokeDasharray: "0 276" }}
                          animate={{ strokeDasharray: `${(budgetPercentage / 100) * 276} 276` }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          cx="48" cy="48" r="44" fill="none" 
                          className={cn("strokeWidth-6", budgetPercentage > 90 ? "stroke-red-400 drop-shadow-[0_0_12px_rgba(248,113,113,0.4)]" : "stroke-emerald-400 drop-shadow-[0_0_12px_rgba(52,211,153,0.4)]")}
                          strokeWidth="6" strokeLinecap="round"
                        ></motion.circle>
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center font-black text-xl font-display text-white">{Math.round(budgetPercentage)}%</div>
                    </div>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">{t('dashboard.spentToday')}</p>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-2xl relative overflow-hidden group flex flex-col justify-center">
                    <div className="absolute top-0 left-0 w-full h-1 bg-emerald-400/20 group-hover:bg-emerald-400 transition-colors"></div>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 italic">Budget Tersisa</p>
                    <p className={cn("text-3xl font-black font-display italic", budgetRemaining < 0 ? "text-red-400" : "text-white")}>Rp{budgetRemaining.toLocaleString()}</p>
                    <div className="flex items-center gap-2 mt-2">
                       <TrendingUp className="w-3 h-3 text-emerald-400" />
                       <span className="text-[10px] font-black text-emerald-400 uppercase tracking-tighter italic">Hari Ini</span>
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-2xl relative overflow-hidden group flex flex-col justify-center">
                    <div className="absolute top-0 left-0 w-full h-1 bg-orange-400/20 group-hover:bg-orange-400 transition-colors"></div>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 italic translate-y-[-4px]">Status Dompet</p>
                    <div className={cn(
                      "text-2xl font-black font-display italic uppercase px-4 py-1 rounded-xl w-fit",
                      budgetRemaining > 5000 ? "bg-emerald-400/10 text-emerald-400" : budgetRemaining >= 0 ? "bg-orange-400/10 text-orange-400" : "bg-red-400/10 text-red-400"
                    )}>
                      {budgetRemaining > 5000 ? "Aman Banget" : budgetRemaining >= 0 ? "Hati-Hati" : "Boncos!"}
                    </div>
                    <p className="text-[10px] font-black text-slate-500 mt-2 uppercase tracking-tighter italic">Berdasarkan Budget Harian</p>
                  </div>

                  <div className={cn(
                    "bg-slate-900 border p-6 rounded-3xl shadow-2xl relative overflow-hidden group flex flex-col justify-center transition-all",
                    workoutType ? "border-blue-500 shadow-blue-500/10" : "border-slate-800 opacity-60"
                  )}>
                    <div className={cn("absolute top-0 left-0 w-full h-1 transition-colors", workoutType ? "bg-blue-500" : "bg-slate-800")}></div>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 italic">Status Olahraga</p>
                    {workoutType ? (
                      <div>
                        <p className="text-2xl font-black font-display italic text-blue-400 uppercase leading-none">{workoutType}</p>
                        <div className="flex items-center gap-2 mt-2">
                           <CheckCircle2 className="w-3 h-3 text-blue-400" />
                           <span className="text-[10px] font-black text-blue-400 uppercase tracking-tighter italic">Selesai Hari Ini</span>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <p className="text-2xl font-black font-display italic text-slate-700 uppercase leading-none">Belum Ada</p>
                        <p className="text-[10px] font-black text-slate-700 mt-2 uppercase tracking-tighter italic">AYO GERAK!</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-8 rounded-[40px] relative overflow-hidden group transition-all hover:bg-slate-900/80">
                  <div className="absolute -top-24 -right-24 p-4 opacity-5 group-hover:opacity-10 transition-all duration-700 group-hover:scale-150 rotate-12">
                    <ChefHat className="w-72 h-72" />
                  </div>
                  <div className="flex items-center justify-between mb-10 relative z-10">
                    <h3 className="font-black font-display text-2xl uppercase italic text-white tracking-tight">{t('dashboard.recommendedMealToday')}</h3>
                  </div>
                  
                  {loadingMeals ? (
                    <div className="flex gap-8 items-center animate-pulse">
                      <div className="w-48 h-48 bg-slate-950 rounded-[32px] shrink-0" />
                      <div className="flex-1 space-y-6">
                        <div className="h-10 w-3/4 bg-slate-950 rounded-full" />
                        <div className="h-6 w-1/2 bg-slate-950 rounded-full" />
                        <div className="grid grid-cols-3 gap-4">
                           <div className="h-20 bg-slate-950 rounded-2xl" />
                           <div className="h-20 bg-slate-950 rounded-2xl" />
                           <div className="h-20 bg-slate-950 rounded-2xl" />
                        </div>
                      </div>
                    </div>
                  ) : meals.length > 0 ? (
                    <div className="flex flex-col md:flex-row gap-10 items-start relative z-10">
                      <div className="w-48 h-48 bg-gradient-to-br from-emerald-400/20 to-slate-950 rounded-[40px] shrink-0 border-4 border-slate-800 shadow-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                        <ChefHat className="w-20 h-20 text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.3)]" />
                      </div>
                      <div className="flex-1 space-y-6">
                        <div>
                          <h4 className="text-4xl font-black text-white font-display tracking-tight uppercase italic leading-none">{meals[0].name}</h4>
                          <p className="text-xs text-slate-500 font-bold uppercase tracking-[0.2em] mt-3">{t('dashboard.estimation')}: <span className="text-emerald-400">Rp{(meals[0].cost || 0).toLocaleString()}</span> • HIGH PROTEIN</p>
                        </div>
                        <div className="flex gap-4">
                          {[
                            { label: t('dashboard.protein'), val: `${meals[0].protein}g`, color: 'emerald' },
                            { label: t('dashboard.fullness'), val: 'MAX', color: 'emerald' }
                          ].map((stat, i) => (
                            <div key={i} className="bg-slate-950 border border-slate-800 px-5 py-4 rounded-3xl flex-1 text-center hover:border-slate-700 transition-colors shadow-inner">
                              <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest mb-1">{stat.label}</p>
                              <p className={`text-lg font-black font-display text-${stat.color}-400`}>{stat.val}</p>
                            </div>
                          ))}
                        </div>
                        <p className="mt-8 text-sm text-slate-300 leading-relaxed italic border-l-4 border-emerald-400 pl-6 py-2 bg-emerald-400/5 rounded-r-2xl">
                          "{meals[0].reason}"
                        </p>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>

              {/* Right Column */}
              <div className="flex-1 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="bg-slate-900 border border-slate-800 rounded-[40px] p-8 shadow-2xl relative overflow-hidden group">
                  <div className="flex items-center justify-between mb-10">
                    <h3 className="text-xs font-black text-white uppercase tracking-[0.2em] italic leading-none">
                      {t('dashboard.macros.title')}
                    </h3>
                    <Badge variant="outline" className="text-[9px] border-slate-700 text-slate-500 font-black">{t('dashboard.macros.today')}</Badge>
                  </div>
                  <div className="space-y-10">
                    {[
                      { label: t('dashboard.macros.carbs'), current: 120, total: 200, color: 'emerald-400' },
                      { label: t('dashboard.macros.protein'), current: 85, total: 150, color: 'emerald-400' },
                      { label: t('dashboard.macros.fats'), current: 30, total: 60, color: 'emerald-400' },
                    ].map((macro, i) => (
                      <div key={i} className="group/macro">
                        <div className="flex justify-between items-end mb-3">
                          <span className="text-slate-500 uppercase tracking-widest text-[10px] font-black">{macro.label}</span>
                          <span className="text-white font-black text-sm italic font-display">{macro.current}g <span className="text-slate-700 font-normal">/ {macro.total}g</span></span>
                        </div>
                        <div className="h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800 shadow-inner">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${(macro.current/macro.total) * 100}%` }}
                            transition={{ duration: 1.5, delay: i * 0.2 }}
                            className={`h-full bg-${macro.color} shadow-[0_0_15px_rgba(52,211,153,0.5)] group-hover/macro:scale-y-110 transition-transform`}
                          ></motion.div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-[40px] p-8 relative overflow-hidden group shadow-2xl">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-emerald-400 rounded-2xl flex items-center justify-center text-slate-950 shadow-xl shadow-emerald-400/20">
                      <Dumbbell className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-base font-black text-white uppercase tracking-tight italic leading-none">{t('dashboard.exerciseRecs.title')}</h3>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1.5">{t('dashboard.exerciseRecs.subtitle')}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      { icon: '💪', type: t('dashboard.exerciseRecs.types.strength'), desc: t('dashboard.exerciseRecs.desc.strength') },
                      { icon: '🚴', type: t('dashboard.exerciseRecs.types.cardio'), desc: t('dashboard.exerciseRecs.desc.cardio') },
                      { icon: '🧘', type: t('dashboard.exerciseRecs.types.flex'), desc: t('dashboard.exerciseRecs.desc.flex') },
                    ].map((rec, i) => (
                      <div key={i} className="p-5 bg-slate-950 border border-slate-800 rounded-3xl hover:border-emerald-400 transition-all cursor-default group/item flex gap-4 items-start shadow-inner">
                        <span className="text-3xl bg-slate-900 w-12 h-12 flex items-center justify-center rounded-2xl group-hover/item:scale-110 transition-transform shrink-0 border border-slate-800 shadow-xl">{rec.icon}</span>
                        <div>
                           <span className="font-black text-xs text-white uppercase tracking-widest block mb-1 italic">{rec.type}</span>
                           <p className="text-[10px] text-slate-400 font-bold leading-relaxed group-hover/item:text-slate-200 transition-colors uppercase tracking-tight">
                            {rec.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'meals' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-12"
            >
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800">
                <div className="text-center md:text-left">
                  <h2 className="text-5xl md:text-6xl font-black font-display tracking-tighter leading-none italic mb-4 text-white uppercase mt-4 underline decoration-emerald-500/20 underline-offset-8 decoration-8">{t('dashboard.mealRecommendations')}</h2>
                  <p className="text-slate-500 font-black uppercase tracking-widest text-xs">AI-Powered menu based on Rp{(userData?.budget || 0).toLocaleString()} • {meals.length} options</p>
                </div>
                <Button 
                  onClick={async () => {
                    setLoadingMeals(true);
                    const modifiedData = { ...userData, isSurvival: survivalMode, isWorkout: workoutMode };
                    const m = await generateMealRecommendations(modifiedData, i18n.language);
                    setMeals(m);
                    setLoadingMeals(false);
                  }}
                  className="bg-emerald-400 hover:bg-emerald-300 text-slate-900 font-black px-10 h-16 rounded-2xl shadow-2xl shadow-emerald-400/20 text-sm uppercase italic tracking-widest mt-6"
                >
                  Regenerate Menu <Zap className="ml-3 w-5 h-5" />
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                 {loadingMeals ? Array(6).fill(0).map((_, i) => (
                    <div key={i} className="h-[580px] bg-slate-900 border border-slate-800 rounded-[56px] animate-pulse" />
                 )) : meals.map((meal, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                       <Card className={cn(
                         "bg-slate-900 border-slate-800 rounded-[56px] overflow-hidden hover:border-emerald-400 shadow-3xl transition-all duration-500 group relative h-full flex flex-col p-2",
                         selectedMeals.includes(meal.name) && "border-emerald-400 ring-4 ring-emerald-400/10"
                       )}>
                          <div className="h-64 relative overflow-hidden rounded-[50px] m-2 bg-gradient-to-br from-slate-950 to-slate-900 flex items-center justify-center">
                              <div className="absolute inset-0 opacity-10 flex flex-wrap gap-4 p-4 overflow-hidden">
                                {Array(8).fill(0).map((_, idx) => {
                                  const icons = [ChefHat, Flame, Zap, TrendingUp];
                                  const Icon = icons[idx % icons.length];
                                  return <Icon key={idx} className="w-20 h-20 text-emerald-400 rotate-12" />;
                                })}
                              </div>
                              {meals[0].name.toLowerCase().includes('telur') ? (
                                <Zap className="w-24 h-24 text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.3)] relative z-10" />
                              ) : meals[0].name.toLowerCase().includes('nasi') ? (
                                <ChefHat className="w-24 h-24 text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.3)] relative z-10" />
                              ) : (
                                <Flame className="w-24 h-24 text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.3)] relative z-10" />
                              )}
                              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                              <Badge className="absolute top-8 left-8 bg-emerald-400 text-slate-900 font-black uppercase text-[10px] tracking-[0.3em] px-5 py-2 shadow-2xl">{meal.type.toUpperCase()}</Badge>
                              <div className="absolute bottom-8 left-10 right-10 flex justify-between items-end">
                                <div>
                                   <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em] mb-1">Price</p>
                                   <p className="text-3xl font-black text-emerald-400 font-display italic leading-none">Rp{(meal.cost || 0).toLocaleString()}</p>
                                </div>
                             </div>
                          </div>
                          <CardContent className="p-10 space-y-8 flex-1 flex flex-col">
                             <div>
                               <h3 className="text-3xl font-black font-display tracking-tighter group-hover:text-emerald-400 transition-colors uppercase italic leading-tight text-white">{meal.name}</h3>
                               <p className="mt-4 text-xs text-slate-500 font-bold uppercase tracking-widest italic">{t('dashboard.macros.protein')} <span className="text-emerald-400">{meal.protein}g</span> • {t('dashboard.macros.carbs')} <span className="text-emerald-400">{meal.carbs}g</span></p>
                             </div>
                             
                             <div className="bg-slate-950 border border-slate-800 p-8 rounded-[32px] relative shadow-inner">
                                <div className="absolute -top-3 left-8 px-4 bg-slate-950 text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] border border-slate-800 rounded-full shadow-lg">AI INSIGHT</div>
                                <p className="text-sm text-slate-300 leading-relaxed italic group-hover:text-white transition-colors">"{meal.reason}"</p>
                             </div>

                             <Button 
                                onClick={() => {
                                  if (selectedMeals.includes(meal.name)) {
                                    setSelectedMeals(selectedMeals.filter(m => m !== meal.name));
                                  } else {
                                    setSelectedMeals([...selectedMeals, meal.name]);
                                  }
                                }}
                                className={cn(
                                  "mt-auto w-full h-20 rounded-3xl font-black text-xs uppercase tracking-[0.3em] transition-all italic shadow-2xl p-6",
                                  selectedMeals.includes(meal.name) 
                                    ? "bg-emerald-400 text-slate-950 shadow-emerald-400/30 scale-95" 
                                    : "bg-slate-800 text-slate-500 hover:bg-slate-700 hover:text-white"
                                )}
                             >
                                {selectedMeals.includes(meal.name) ? 'TERPILIH ✓' : 'PILIH MENU +'}
                             </Button>
                          </CardContent>
                       </Card>
                    </motion.div>
                 ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'finance' && (
            <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800">
                <div className="text-center md:text-left">
                  <h2 className="text-5xl md:text-6xl font-black font-display tracking-tighter leading-none italic mb-4 text-white uppercase mt-4 underline decoration-orange-500/20 underline-offset-8 decoration-8">{t('dashboard.nav.finance')}</h2>
                  <p className="text-slate-500 font-black uppercase tracking-widest text-xs">Pantau pengeluaran jajan kamu di sini • Anti-Boncos Analysis</p>
                </div>
                <Button onClick={() => setShowAddExpense(true)} className="bg-orange-500 hover:bg-orange-400 text-slate-950 font-black h-20 rounded-3xl px-12 shadow-2xl shadow-orange-500/30 uppercase italic text-sm tracking-widest leading-none mt-6">
                  <Plus className="mr-3 w-8 h-8" /> {t('dashboard.addExpense')}
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { label: "Daily Limit", val: `Rp ${(userData?.budget || 0).toLocaleString()}`, color: "emerald-400" },
                  { label: t('dashboard.spentToday'), val: `Rp ${logs.filter(l => new Date(l.date).toDateString() === new Date().toDateString()).reduce((acc, curr) => acc + curr.cost, 0).toLocaleString()}`, color: "white" },
                  { label: "Current Balance", val: `Rp ${((userData?.budget || 0) - logs.filter(l => new Date(l.date).toDateString() === new Date().toDateString()).reduce((acc, curr) => acc + curr.cost, 0)).toLocaleString()}`, color: "emerald-400" },
                ].map((item, i) => (
                  <div key={i} className="bg-slate-900 border border-slate-800 p-10 rounded-[40px] shadow-3xl relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-800 group-hover:bg-emerald-400 transition-colors"></div>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-4">{item.label}</p>
                    <p className={`text-4xl font-black font-display text-${item.color} italic leading-none`}>{item.val}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <Card className="lg:col-span-2 bg-slate-900 border-slate-800 rounded-[56px] p-12 shadow-3xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-5">
                    <History className="w-56 h-56" />
                  </div>
                  <div className="flex items-center justify-between mb-12 relative z-10">
                    <h3 className="font-black text-2xl uppercase italic tracking-tighter text-white flex items-center gap-4">
                       <Wallet className="w-8 h-8 text-orange-400" /> Daftar Pengeluaran Terakhir
                    </h3>
                    <Badge className="bg-slate-800 text-slate-400 font-black uppercase text-[10px] tracking-widest px-4 py-1.5">RECENT ITEMS</Badge>
                  </div>
                  
                  {logs.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-28 text-center opacity-40 relative z-10">
                       <div className="w-32 h-32 bg-slate-800 rounded-full flex items-center justify-center mb-10 shadow-2xl border border-slate-700">
                          <Plus className="w-16 h-16 text-slate-500" />
                       </div>
                       <p className="font-black uppercase tracking-[0.4em] text-sm text-white">Dompet Kamu Masih Rapi</p>
                       <p className="text-xs uppercase font-bold mt-3 tracking-widest text-emerald-400 italic">Mulai catat jajanmu untuk analisa Anti-Boncos!</p>
                    </div>
                  ) : (
                    <div className="space-y-6 relative z-10">
                      {logs.map((tx, i) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, x: -30 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="flex items-center justify-between p-8 bg-slate-950 border border-slate-800 rounded-[32px] border-l-[12px] border-l-emerald-400 hover:border-slate-700 transition-all hover:translate-x-2"
                        >
                          <div className="flex gap-6 items-center">
                            <div className="w-16 h-16 rounded-3xl flex items-center justify-center font-black bg-emerald-400/10 text-emerald-400 shadow-2xl border border-emerald-400/20">
                              {tx.type === 'workout' ? <Dumbbell className="w-8 h-8" /> : <CheckCircle2 className="w-8 h-8" />}
                            </div>
                            <div>
                              <p className="font-black text-2xl tracking-tighter text-white uppercase italic leading-none">{tx.name}</p>
                              <p className="text-[10px] text-slate-500 uppercase font-black mt-3 tracking-[0.2em] italic">
                                {new Date(tx.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {tx.type.toUpperCase()}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-6">
                            <p className="font-black font-display text-3xl text-emerald-400 italic">{tx.cost > 0 ? `Rp ${(tx.cost || 0).toLocaleString()}` : 'FREE (LOG)'}</p>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteLog(tx.date)}
                              className="w-10 h-10 p-0 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 transition-all hover:scale-110"
                            >
                              <Trash2 className="w-5 h-5" />
                            </Button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </Card>

                <div className="space-y-10">
                   <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 p-12 rounded-[56px] shadow-3xl relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-30 transition-all rotate-12 group-hover:scale-150 duration-700">
                         <Zap className="w-56 h-56" />
                      </div>
                      <h4 className="text-slate-950 font-black text-[10px] uppercase tracking-[0.4em] mb-10 italic leading-none border-b border-slate-950/20 pb-4">Daily Nutrition Insight</h4>
                      <p className="text-lg text-slate-950 font-black leading-relaxed italic border-l-8 border-slate-950 pl-8 py-3 bg-white/10 rounded-r-3xl">
                        "Pastikan asupan protein tercapai hari ini untuk mendukung metabolisme tokomu. Stay Fit!"
                      </p>
                   </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'workout' && (
            <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
               <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800">
                <div className="text-center md:text-left">
                  <h2 className="text-5xl md:text-6xl font-black font-display tracking-tighter leading-none italic mb-4 text-white uppercase mt-4 underline decoration-blue-500/20 underline-offset-8 decoration-8">{t('dashboard.workoutFuelTracker')}</h2>
                  <p className="text-slate-500 font-black uppercase tracking-widest text-xs">Optimalkan Performamu dengan AI Nutrisi Timing • Power Sessions</p>
                </div>
                <Button onClick={() => setWorkoutMode(!workoutMode)} className={cn(
                  "h-20 px-12 rounded-3xl font-black text-sm uppercase tracking-widest transition-all italic shadow-3xl mt-6",
                  workoutMode ? "bg-blue-500 text-white shadow-blue-500/30 ring-4 ring-blue-500/20" : "bg-slate-800 text-slate-600 hover:bg-slate-700 hover:text-white"
                )}>
                  {workoutMode ? t('dashboard.modeActive') : t('dashboard.activateMode')}
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
                  <Card className="bg-slate-900 border border-slate-800 rounded-[56px] overflow-hidden p-12 shadow-3xl hover:border-emerald-400 transition-all group relative">
                    <div className="flex items-center justify-between mb-12">
                       <h3 className="text-emerald-400 font-black uppercase tracking-[0.4em] text-[10px] italic">TARGET HIDRASI & RECOVERY</h3>
                       <Droplets className="w-5 h-5 text-emerald-400 text-pulse animate-pulse" />
                    </div>
                    <div className="flex flex-col items-center justify-center py-4">
                       <div className="relative w-40 h-40 flex items-center justify-center">
                          <svg className="w-full h-full -rotate-90">
                            <circle cx="80" cy="80" r="70" fill="none" className="stroke-slate-800" strokeWidth="8"></circle>
                            <motion.circle 
                              initial={{ strokeDasharray: "0 440" }}
                              animate={{ strokeDasharray: `${(waterCount / 8) * 440} 440` }}
                              transition={{ duration: 1 }}
                              cx="80" cy="80" r="70" fill="none" className="stroke-emerald-400" strokeWidth="8" strokeLinecap="round"
                            ></motion.circle>
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                             <p className="text-4xl font-black font-display text-white italic">{waterCount}</p>
                             <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Gelas / 8</p>
                          </div>
                       </div>
                       <div className="flex gap-4 mt-10">
                          <Button 
                            onClick={() => setWaterCount(Math.max(0, waterCount - 1))}
                            variant="outline" 
                            className="w-12 h-12 rounded-full border-2 border-slate-800 text-slate-500 hover:text-white"
                          >-</Button>
                          <Button 
                            onClick={() => setWaterCount(Math.min(20, waterCount + 1))}
                            className="bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black h-12 px-8 rounded-full shadow-lg shadow-emerald-400/20 uppercase italic text-xs tracking-widest"
                          >Tambah Gelas</Button>
                          <Button 
                            onClick={() => setWaterCount(waterCount + 1)}
                            variant="outline" 
                            className="w-12 h-12 rounded-full border-2 border-slate-800 text-slate-500 hover:text-white"
                          >+</Button>
                       </div>
                    </div>
                    <p className="text-[10px] text-slate-500 font-bold text-center mt-8 uppercase tracking-widest leading-relaxed">
                      "Hidrasi cukup meningkatkan konsentrasi dan pemulihan otot hingga <span className="text-emerald-400">20%</span>"
                    </p>
                  </Card>

                  <Card className="bg-slate-900 border border-slate-800 rounded-[56px] overflow-hidden p-12 shadow-3xl text-center flex flex-col items-center justify-center group relative border-t-8 border-t-emerald-500">
                    <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    <div className="w-32 h-32 bg-emerald-500/20 rounded-full flex items-center justify-center mb-10 border-4 border-emerald-500/30 shadow-3xl relative z-10 transition-transform group-hover:scale-110 duration-1000">
                      <TrendingUp className="text-emerald-400 w-16 h-16" />
                    </div>
                    <h4 className="font-black font-display uppercase italic text-4xl mb-2 text-white tracking-tighter relative z-10 leading-none">
                      85% SUCCESS
                    </h4>
                    <p className="text-[10px] text-emerald-400 uppercase font-black tracking-[0.4em] mb-8 relative z-10">FITNESS SCORE HARI INI</p>
                    
                    <div className="w-full space-y-4 mb-10 relative z-10">
                       <div className="flex justify-between text-[9px] font-black text-slate-500 uppercase tracking-widest px-2">
                          <span>Konsistensi</span>
                          <span className="text-white">UNGGUL</span>
                       </div>
                       <div className="h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                          <div className="h-full w-[85%] bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]"></div>
                       </div>
                    </div>

                    <Button 
                      onClick={() => setActiveTab('meals')}
                      className="bg-slate-950 hover:bg-slate-800 text-white font-black w-full h-20 rounded-3xl border-2 border-slate-800 uppercase italic tracking-widest text-xs relative z-10 active:scale-95 transition-all"
                    >
                      Lihat Detail Score
                    </Button>
                  </Card>
              </div>

              <div className="hidden">
                 <div className="absolute -bottom-20 -right-20 p-8 opacity-5 group-hover:opacity-10 transition-all rotate-12 group-hover:scale-110">
                    <Dumbbell className="w-72 h-72" />
                 </div>
                 <div className="shrink-0 flex items-center justify-center w-28 h-28 rounded-[32px] bg-slate-950 border-2 border-slate-800 shadow-3xl relative z-10">
                    <ListTodo className="w-14 h-14 text-blue-400" />
                 </div>
                 <div className="flex-1 text-center md:text-left relative z-10">
                    <h4 className="hidden">Rantai Konsistensi</h4>
                    {/* Removed p */}
                 </div>
                 <Button variant="outline" className="font-black uppercase tracking-widest text-sm h-20 px-16 rounded-3xl border-4 border-slate-800 hover:bg-slate-800/80 hover:text-white transition-all text-slate-400 italic relative z-10 whitespace-nowrap shadow-2xl">
                  Lihat Detail <ArrowRight className="ml-4 w-6 h-6"/>
                 </Button>
              </div>
            </div>
          )}
        </div>
      </main>

             {/* Add Workout Modal */}
       <AnimatePresence>
         {showAddWorkout && (
           <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-2xl bg-slate-950/80">
             <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 50 }}
                className="bg-slate-900 border-4 border-slate-800 w-full max-w-xl rounded-[64px] p-16 shadow-3xl shadow-black relative overflow-hidden text-center"
             >
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/10 blur-[80px]" />
                <Button onClick={() => setShowAddWorkout(false)} variant="ghost" className="absolute top-10 right-10 w-12 h-12 p-0 rounded-full hover:bg-slate-800 text-slate-600 transition-all hover:rotate-90">
                   <X className="w-8 h-8" />
                </Button>
                <div className="w-24 h-24 bg-blue-500/20 rounded-[32px] flex items-center justify-center mb-8 mx-auto border-2 border-blue-500/30">
                  <Dumbbell className="w-12 h-12 text-blue-400" />
                </div>
                <h3 className="text-4xl font-black font-display text-white italic uppercase tracking-tighter mb-4 leading-none">CATAT OLAHRAGA</h3>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-[0.4em] mb-12 italic">Pilih jenis latihan yang kamu selesaikan hari ini!</p>
                
                <div className="grid grid-cols-1 gap-4 text-left">
                  {[
                    { label: 'Strength Training', icon: '💪', sub: 'Weights, Gym, Bodyweight' },
                    { label: 'Running / Cardio', icon: '🏃', sub: 'Jogging, Sprint, Cycling' },
                    { label: 'Futsal / Team Sports', icon: '⚽', sub: 'Futsal, Basketball, Badminton' },
                    { label: 'Yoga / Flexibility', icon: '🧘', sub: 'Stretching, Pilates' },
                  ].map((item) => (
                    <Button 
                      key={item.label}
                      onClick={() => handleLogWorkout(item.label)}
                      className="group flex items-center justify-between p-8 bg-slate-950 border-2 border-slate-800 h-24 rounded-[32px] hover:border-blue-500 transition-all font-display"
                    >
                      <div className="flex items-center gap-6">
                        <span className="text-4xl">{item.icon}</span>
                        <div>
                          <p className="text-xl font-black text-white italic uppercase tracking-tight">{item.label}</p>
                          <p className="text-[9px] font-black uppercase tracking-[0.3em] mt-1 text-slate-500 group-hover:text-blue-400 transition-colors">{item.sub}</p>
                        </div>
                      </div>
                      <Plus className="w-8 h-8 text-slate-700 group-hover:text-blue-400 transition-all" />
                    </Button>
                  ))}
                </div>
             </motion.div>
           </div>
         )}
       </AnimatePresence>

       {/* Add Expense Modal */}
      <AnimatePresence>
        {showAddExpense && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-2xl bg-slate-950/80">
            <motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 50 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 50 }}
               className="bg-slate-900 border-4 border-slate-800 w-full max-w-xl rounded-[64px] p-16 shadow-3xl shadow-black relative overflow-hidden"
            >
               <div className="absolute -top-10 -left-10 w-40 h-40 bg-orange-500/10 blur-[80px]" />
               <Button onClick={() => setShowAddExpense(false)} variant="ghost" className="absolute top-10 right-10 w-12 h-12 p-0 rounded-full hover:bg-slate-800 text-slate-600 transition-all hover:rotate-90">
                  <X className="w-8 h-8" />
               </Button>
               <h3 className="text-5xl font-black font-display text-white italic uppercase tracking-tighter mb-4 leading-none">TAMBAH JAJAN</h3>
               <p className="text-xs text-slate-500 font-bold uppercase tracking-[0.4em] mb-12 italic">Catat pengeluaranmu agar tetap Anti-Boncos!</p>
               
               <div className="space-y-10">
                  <div className="space-y-4">
                     <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] ml-4">Nama Pengeluaran</p>
                     <input 
                       type="text" 
                       placeholder="Misal: Boba Sugar Blast"
                       value={expenseName}
                       onChange={(e) => setExpenseName(e.target.value)}
                       className="w-full bg-slate-950 border-2 border-slate-800 h-20 px-8 rounded-3xl text-white font-black text-xl italic tracking-tight focus:border-orange-500 transition-all outline-none shadow-inner"
                     />
                  </div>
                  <div className="space-y-4">
                     <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] ml-4">Jumlah (Rp)</p>
                     <input 
                       type="number" 
                       placeholder="Misal: 25000"
                       value={expenseAmount}
                       onChange={(e) => setExpenseAmount(e.target.value)}
                       className="w-full bg-slate-950 border-2 border-slate-800 h-20 px-8 rounded-3xl text-white font-black text-xl italic tracking-tight focus:border-orange-500 transition-all outline-none shadow-inner"
                     />
                  </div>
                  <Button onClick={handleAddExpense} className="w-full h-24 bg-orange-500 hover:bg-orange-400 text-slate-950 font-black rounded-[32px] shadow-3xl shadow-orange-500/30 uppercase italic tracking-[0.2em] text-lg mt-8 active:scale-95 transition-all">
                     Simpan Pengeluaran ✓
                  </Button>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

const ArrowRight = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
);

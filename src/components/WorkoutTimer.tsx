import { useState, useEffect } from 'react';
import { Timer, Play, Pause, RotateCcw } from 'lucide-react';
import { Button } from './ui/button';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

export function WorkoutTimer() {
  const { t } = useTranslation();
  const [seconds, setSeconds] = useState(60);
  const [isActive, setIsActive] = useState(false);
  const [customMinutes, setCustomMinutes] = useState('1');

  useEffect(() => {
    let interval: any = null;
    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((seconds) => seconds - 1);
      }, 1000);
    } else if (seconds === 0) {
      setIsActive(false);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const toggle = () => setIsActive(!isActive);
  const reset = () => {
    setSeconds(parseInt(customMinutes) * 60 || 60);
    setIsActive(false);
  };

  const updateDuration = (val: string) => {
    setCustomMinutes(val);
    const mins = parseInt(val) || 0;
    setSeconds(mins * 60);
    setIsActive(false);
  };

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20 mt-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Timer className="w-4 h-4 text-blue-400" />
          <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">{t('timer.title') || 'Timer'}</span>
        </div>
        <div className="flex items-center gap-1">
          <input 
            type="number" 
            value={customMinutes}
            onChange={(e) => updateDuration(e.target.value)}
            disabled={isActive}
            className="w-10 bg-slate-900 border border-slate-800 rounded px-1 py-0.5 text-[10px] font-bold text-center text-blue-400 focus:outline-none focus:border-blue-400 transition-colors"
          />
          <span className="text-[8px] font-black text-slate-500 uppercase">min</span>
        </div>
      </div>

      <div className="flex items-center justify-center mb-4">
        <span className="text-4xl font-black font-display text-white tabular-nums drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]">{formatTime(seconds)}</span>
      </div>

      <div className="flex gap-2">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={toggle}
          className={cn(
            "flex-1 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
            isActive ? "bg-red-500/20 text-red-400 hover:bg-red-500/30" : "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
          )}
        >
          {isActive ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
          {isActive ? (t('timer.pause') || 'PAUSE') : (t('timer.start') || 'MULAI')}
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={reset}
          className="bg-slate-800 hover:bg-slate-700 text-slate-400 h-10 w-10 p-0 rounded-xl"
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

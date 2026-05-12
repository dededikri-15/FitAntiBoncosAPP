import { useState, useEffect } from 'react';
import { auth, db } from './services/firebaseService';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDocFromServer } from 'firebase/firestore';
import { LandingPage } from './pages/LandingPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { DashboardPage } from './pages/DashboardPage';
import { getUserProfile } from './services/firebaseService';
import './i18n';

type AppState = 'landing' | 'onboarding' | 'dashboard';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [appState, setAppState] = useState<AppState>('landing');
  const [userData, setUserData] = useState<any>(null);
  const [offlineError, setOfflineError] = useState(false);

  useEffect(() => {
    async function testConnection() {
      try {
        await getDocFromServer(doc(db, 'test', 'connection'));
        setOfflineError(false);
      } catch (error) {
        if(error instanceof Error && (error.message.includes('the client is offline') || error.message.includes('Failed to get document') || error.message.includes('permission-denied'))) {
          // permission-denied is also a sign of connection to the right place but failing rules, 
          // which means we ARE online. Only 'client is offline' or 'Failed to get document' (without server contact) are true offline.
          if (!error.message.includes('permission-denied')) {
            console.error("Please check your Firebase configuration or connection.");
            setOfflineError(true);
          } else {
            setOfflineError(false);
          }
        }
      }
    }
    testConnection();

    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        try {
          const profile = await getUserProfile(u.uid);
          if (profile) {
            setUserData(profile);
            setAppState('dashboard');
          } else {
            setAppState('onboarding');
          }
        } catch (error) {
          console.error("Failed to fetch user profile:", error);
        }
      } else {
        setAppState('landing');
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-950">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500"></div>
          {offlineError && <p className="text-red-400 text-xs font-bold uppercase tracking-widest animate-pulse">Connection Issues Detected</p>}
        </div>
      </div>
    );
  }

  const handleSignOut = async () => {
    if (userData?.isDemo) {
      setUserData(null);
      setAppState('landing');
      return;
    }
    try {
      await auth.signOut();
      setUserData(null);
      setAppState('landing');
    } catch (e) {
      console.error("Sign out fail", e);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-emerald-500/30">
      {appState === 'landing' && <LandingPage onStart={() => setAppState('onboarding')} />}
      {appState === 'onboarding' && <OnboardingPage user={user} onBack={() => setAppState('landing')} onComplete={(data) => {
        setUserData(data);
        setAppState('dashboard');
      }} />}
      {appState === 'dashboard' && <DashboardPage userData={userData} onSignOut={handleSignOut} />}
    </div>
  );
}

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'id',
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: {
        translation: {
          landing: {
            title: "Healthy Living Doesn't Have to Be Expensive",
            subtitle: "FitAntiBoncos: Smart Meal Planner for your Diet, Workout, and Wallet.",
            cta: "Get Started Now",
            features: "Advanced Features",
            feature1: "Smart Meal Planning",
            feature1Desc: "AI-powered recommendations based on your budget and fitness goal.",
            feature2: "Anti Boncos Tracker",
            feature2Desc: "Track your spending and avoid wasteful eating habits.",
            feature3: "Workout Fuel Mode",
            feature3Desc: "Get the right energy before and after your exercise session."
          },
          onboarding: {
            step1Title: "The Basics",
            setupIntro: "Tell us a bit about your physical profile.",
            step2Title: "Your Target",
            goalIntro: "Choose your body target and routine activity.",
            step3Title: "Daily Budget",
            budgetIntro: "Set the daily meal budget you want to spend.",
            budgetInputLabel: "enter budget per day",
            labels: {
              name: "Full Name",
              age: "Age",
              height: "Height (cm)",
              weight: "Weight (kg)",
              goal: "Body Goal",
              activity: "Workout Activity",
              budget: "Daily Food Budget"
            },
            goals: {
              diet: "Diet",
              bulking: "Bulking",
              maintenance: "Weight Maintenance",
              healthy: "Healthy Lifestyle"
            },
            activities: {
              gym: "Gym",
              running: "Running",
              futsal: "Futsal",
              badminton: "Badminton",
              active: "Active/Student",
              casual: "Casual Lifestyle"
            },
            btns: {
              back: "Back",
              next: "Next",
              launch: "Launch App",
              backHome: "Back to Home"
            }
          },
          dashboard: {
            nav: {
              overview: "Dashboard",
              meals: "Meal Plan",
              finance: "Budgeting",
              workout: "Workout Fuel"
            },
            welcome: "Welcome back",
            fitScore: "Fit Score",
            progress: "Progress",
            weeklySpending: "Weekly Spending",
            dailyAnalysis: "Daily Analysis",
            mealRecommendations: "Meal Recommendations",
            budgetWarning: "Anti-Boncos Warning!",
            preWorkout: "Pre-Workout Fuel",
            postWorkout: "Post-Workout Fuel",
            survivalMode: "Survival Mode",
            challenge: "Healthy Challenge",
            signOut: "Sign Out",
            remaining: "remaining today",
            budgetBalance: "Daily Budget Balance",
            savedThisWeek: "Saved this week",
            recommendedMealToday: "Recommended Meal for Today",
            estimation: "Estimation",
            protein: "Protein",
            fullness: "Fullness",
            activeStatus: "Active",
            deactivatedStatus: "Deactivated",
            macros: {
              carbs: "Carbohydrates",
              protein: "Protein",
              fats: "Fats",
              today: "Today",
              title: "Nutritional Ratio"
            },
            analyzeHabits: "Analyze Habits",
            workoutFuelRecs: "Workout Fuel Recs",
            preWorkoutSubtitle: "15-30m before",
            postWorkoutSubtitle: "0-45m after",
            exerciseRecs: {
              title: "Workout Alternatives",
              subtitle: "Besides your main activity, try these to optimize results:",
              types: {
                strength: "Strength Training",
                cardio: "Low-Impact Cardio",
                flex: "Mobility & Flex"
              },
              desc: {
                strength: "Build muscle to increase your physiological efficiency and recover faster.",
                cardio: "Better for joints while maintaining high heart rate efficiency.",
                flex: "Improve recovery and prevent injuries from daily routine."
              }
            },
            financeSubtitle: "Track your daily food expenses and find where you leak money.",
            addExpense: "Add Expense +",
            spentToday: "Spent Today",
            currentBalance: "Current Balance",
            weeklySaving: "Weekly Saving",
            expenseHistory: "Expense History",
            statusGood: "GOOD",
            statusTipTitle: "Gemini Smart Tip",
            workoutFuelTracker: "Workout Fuel Tracker",
            workoutFuelSubtitle: "Optimize your performance with AI-driven nutrient timing.",
            activateMode: "Activate Mode",
            modeActive: "Mode Active ⚡",
            preWorkoutTime: "15-30m before",
            postWorkoutTime: "0-45m after",
            muscleRepairLabel: "Muscle Repair",
            powerSession: "Power Session",
            logWorkout: "Log Workout",
            communityActivity: "Daily Routine Tips",
            viewLeaderboard: "Schedule Routine"
          },
          timer: {
            title: "Rest Timer",
            start: "START",
            pause: "PAUSE",
            reset: "RESET"
          }
        },
      },
      id: {
        translation: {
          landing: {
            title: "Hidup Sehat Gak Harus Mahal",
            subtitle: "FitAntiBoncos: Smart Meal Planner untuk Diet, Olahraga, dan Budget Harian.",
            cta: "Mulai Sekarang",
            features: "Fitur Unggulan",
            feature1: "Smart Meal Planning",
            feature1Desc: "Rekomendasi menu pintar berdasarkan budget dan target tubuhmu.",
            feature2: "Anti Boncos Tracker",
            feature2Desc: "Pantau pengeluaran makan dan hindari habit jajan yang boros.",
            feature3: "Workout Fuel Mode",
            feature3Desc: "Dapatkan energi yang tepat sebelum dan sesudah sesi olahragamu."
          },
          onboarding: {
            step1Title: "Profil Dasar",
            setupIntro: "Beri tahu kami sedikit tentang profil fisikmu.",
            step2Title: "Target Kamu",
            goalIntro: "Pilih target tubuh dan aktivitas rutinmu.",
            step3Title: "Budget Harian",
            budgetIntro: "Atur budget makan harian yang ingin kamu habiskan.",
            budgetInputLabel: "masukkan budget per hari",
            labels: {
              name: "Nama Lengkap",
              age: "Umur",
              height: "Tinggi Badan (cm)",
              weight: "Berat Badan (kg)",
              goal: "Target Tubuh",
              activity: "Aktivitas Olahraga",
              budget: "Budget Makan Harian"
            },
            goals: {
              diet: "Diet",
              bulking: "Bulking",
              maintenance: "Menjaga Berat Badan",
              healthy: "Hidup Sehat"
            },
            activities: {
              gym: "Gym",
              running: "Running",
              futsal: "Futsal",
              badminton: "Badminton",
              active: "Kuliah Aktif",
              casual: "Casual Lifestyle"
            },
            btns: {
              back: "Kembali",
              next: "Lanjut",
              launch: "Buka Aplikasi",
              backHome: "Kembali ke Beranda"
            }
          },
          dashboard: {
            nav: {
              overview: "Dashboard",
              meals: "Menu Makan",
              finance: "Budgeting",
              workout: "Nutrisi Olahraga"
            },
            welcome: "Selamat datang kembali",
            fitScore: "Fit Score",
            progress: "Progres",
            weeklySpending: "Pengeluaran Mingguan",
            dailyAnalysis: "Analisis Harian",
            mealRecommendations: "Rekomendasi Menu",
            budgetWarning: "Peringatan Anti-Boncos!",
            preWorkout: "Energi Pre-Workout",
            postWorkout: "Energi Post-Workout",
            survivalMode: "Survival Mode",
            challenge: "Healthy Challenge",
            signOut: "Keluar",
            remaining: "tersisa hari ini",
            budgetBalance: "Saldo Budget Harian",
            savedThisWeek: "Hemat minggu ini",
            recommendedMealToday: "Rekomendasi Menu Hari Ini",
            estimation: "Estimasi",
            protein: "Protein",
            fullness: "Kekenyangan",
            activeStatus: "Aktif",
            deactivatedStatus: "Nonaktif",
            macros: {
              carbs: "Karbohidrat",
              protein: "Protein",
              fats: "Lemak",
              today: "Hari Ini",
              title: "Rasio Nutrisi"
            },
            analyzeHabits: "Analisis Habit",
            workoutFuelRecs: "Rekomendasi Nutrisi Olahraga",
            preWorkoutSubtitle: "15-30m sebelum",
            postWorkoutSubtitle: "0-45m sesudah",
            exerciseRecs: {
              title: "Alternatif Olahraga",
              subtitle: "Selain aktivitas utamamu, coba ini untuk hasil maksimal:",
              types: {
                strength: "Latihan Beban",
                cardio: "Cardio Intensitas Rendah",
                flex: "Mobilitas & Peregangan"
              },
              desc: {
                strength: "Bentuk otot untuk meningkatkan efisiensi tubuh dan pemulihan lebih cepat.",
                cardio: "Lebih aman untuk sendi namun tetap efektif menjaga ritme jantung.",
                flex: "Meningkatkan pemulihan dan mencegah cedera dari rutinitas harian."
              }
            },
            financeSubtitle: "Pantau pengeluaran makan harian dan temukan di mana uangmu bocor.",
            addExpense: "Tambah Pengeluaran +",
            spentToday: "Terpakai Hari Ini",
            currentBalance: "Saldo Saat Ini",
            weeklySaving: "Hemat Minggu Ini",
            expenseHistory: "Riwayat Pengeluaran",
            statusGood: "BAGUS",
            statusTipTitle: "Tip Pintar Gemini",
            workoutFuelTracker: "Pelacak Nutrisi Olahraga",
            workoutFuelSubtitle: "Optimalkan performamu dengan pengaturan nutrisi berbasis AI.",
            activateMode: "Aktifkan Mode",
            modeActive: "Mode Aktif ⚡",
            preWorkoutTime: "15-30mnt sebelum",
            postWorkoutTime: "0-45mnt sesudah",
            muscleRepairLabel: "Perbaikan Otot",
            powerSession: "Sesi Power",
            logWorkout: "Catat Olahraga",
            communityActivity: "Tips Rutinitas Harian",
            viewLeaderboard: "Atur Rutinitas"
          },
          timer: {
            title: "Timer Istirahat",
            start: "MULAI",
            pause: "PAUSE",
            reset: "RESET"
          }
        },
      },
    },
  });

export default i18n;

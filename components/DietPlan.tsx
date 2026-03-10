import React, { useState, useEffect } from 'react';
import { User, WeeklyMealPlan, DietType } from '../types';
import {
  Coffee,
  Sun,
  Moon,
  Cookie,
  RefreshCcw,
  CheckCircle,
  TrendingUp,
  Calendar,
  ChefHat
} from 'lucide-react';

interface DietPlanProps {
  user: User;
}

const DietPlan: React.FC<DietPlanProps> = ({ user }) => {
  const [weeklyPlan, setWeeklyPlan] = useState<WeeklyMealPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [dietType, setDietType] = useState<DietType>('Standard');
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  // 🔥 Local plan generator (NO API, RANDOM)
const generatePlan = () => {
  setLoading(true);

  setTimeout(() => {
    const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

    // 🍽️ Meal options (randomly selected)
    const breakfasts = [
      "Oats with banana and almonds",
      "Vegetable omelette with toast",
      "Greek yogurt with berries",
      "Idli with sambar",
      "Smoothie bowl with chia seeds"
    ];

    const lunches = [
      "Brown rice with grilled chicken and veggies",
      "Quinoa salad with chickpeas",
      "Paneer curry with chapati",
      "Grilled fish with steamed vegetables",
      "Veggie wrap with hummus"
    ];

    const dinners = [
      "Vegetable soup with toast",
      "Grilled tofu with salad",
      "Chicken stir fry with vegetables",
      "Lentil soup with brown bread",
      "Light dosa with chutney"
    ];

    const snacksList = [
      ["Nuts", "Apple slices", "Green tea"],
      ["Greek yogurt", "Banana", "Herbal tea"],
      ["Roasted chickpeas", "Orange", "Black coffee"],
      ["Protein bar", "Cucumber sticks", "Lemon water"]
    ];

    // 🔥 Random picker
    const randomItem = (arr: any[]) =>
      arr[Math.floor(Math.random() * arr.length)];

    const plan: WeeklyMealPlan = {
      dietType: dietType,

      days: days.map(day => ({
        day,
        breakfast: randomItem(breakfasts),
        lunch: randomItem(lunches),
        dinner: randomItem(dinners),
        snacks: randomItem(snacksList),
        totalCalories: user.goal === "Weight Loss"
          ? 1700 + Math.floor(Math.random() * 200)
          : 2100 + Math.floor(Math.random() * 300)
      })),

      macroDistribution: {
        protein: "30%",
        carbs: "40%",
        fats: "30%"
      }
    };

    setWeeklyPlan(plan);
    setLoading(false);
  }, 1200);
};

  const currentDayPlan = weeklyPlan?.days[selectedDayIndex];

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
        <div className="relative mb-8">
          <div className="w-32 h-32 border-8 border-emerald-50 rounded-full"></div>
          <div className="w-32 h-32 border-8 border-emerald-500 border-t-transparent rounded-full absolute top-0 animate-spin"></div>
          <ChefHat size={48} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-500 animate-pulse" />
        </div>
        <h3 className="text-2xl font-bold text-slate-800">AI Nutritionist is cooking...</h3>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-800">Weekly Planner</h2>
          <p className="text-slate-500">Optimized 7-day schedule for your {user.goal} target.</p>
        </div>

        <div className="flex gap-4">
          <select
            value={dietType}
            onChange={(e) => setDietType(e.target.value as DietType)}
            className="bg-white px-4 py-2 rounded-2xl border"
          >
            <option value="Standard">Standard</option>
            <option value="Vegan">Vegan</option>
            <option value="Keto">Keto / Low Carb</option>
            <option value="High Protein">High Protein</option>
            <option value="Mediterranean">Mediterranean</option>
          </select>

          <button
            onClick={generatePlan}
            className="flex items-center gap-2 px-6 py-2 bg-emerald-600 text-white rounded-2xl"
          >
            <RefreshCcw size={18} />
            Regenerate
          </button>
        </div>
      </header>

      {weeklyPlan && (
        <div className="flex gap-2 overflow-x-auto pb-4">
          {weeklyPlan.days.map((day, idx) => (
            <button
              key={day.day}
              onClick={() => setSelectedDayIndex(idx)}
              className={`px-6 py-3 rounded-2xl font-bold ${
                selectedDayIndex === idx
                  ? "bg-slate-900 text-white"
                  : "bg-white text-slate-500"
              }`}
            >
              {day.day}
            </button>
          ))}
        </div>
      )}

      {currentDayPlan && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <MealCard icon={<Coffee />} title="Breakfast" description={currentDayPlan.breakfast} time="Morning"/>
            <MealCard icon={<Sun />} title="Lunch" description={currentDayPlan.lunch} time="Midday"/>
            <MealCard icon={<Moon />} title="Dinner" description={currentDayPlan.dinner} time="Evening"/>
          </div>

          <div className="bg-white p-8 rounded-3xl border shadow-xl">
            <h3 className="font-black mb-4 flex items-center gap-2">
              <TrendingUp size={18}/> Plan Insights
            </h3>
            <p className="text-3xl font-black text-emerald-500">
              {currentDayPlan.totalCalories} kcal
            </p>

            <div className="mt-6 space-y-4">
              <MacroBar label="Protein" value={weeklyPlan.macroDistribution.protein} />
              <MacroBar label="Carbs" value={weeklyPlan.macroDistribution.carbs} />
              <MacroBar label="Fats" value={weeklyPlan.macroDistribution.fats} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const MacroBar = ({ label, value }: { label: string; value: string }) => (
  <div>
    <p className="text-xs font-bold text-slate-500">{label} — {value}</p>
    <div className="w-full h-2 bg-slate-100 rounded-full mt-1">
      <div className="h-full bg-emerald-500 rounded-full w-3/4"></div>
    </div>
  </div>
);

const MealCard = ({ icon, title, description, time }: any) => (
  <div className="bg-white p-6 rounded-3xl border shadow-sm flex gap-4">
    <div className="p-4 bg-slate-50 rounded-2xl">{icon}</div>
    <div>
      <h4 className="font-black">{title}</h4>
      <p className="text-slate-500">{description}</p>
      <p className="text-xs text-slate-400">{time}</p>
    </div>
  </div>
);

export default DietPlan;


import React, { useState, useEffect } from 'react';
import { User, BMIResult, ActivityLevel } from '../types';
import { Info, CheckCircle, ArrowRight, User as UserIcon, Activity, Target } from 'lucide-react';

interface BMIProps {
  user: User;
  onUpdateUser: (user: User) => void;
}

const BMICalculator: React.FC<BMIProps> = ({ user, onUpdateUser }) => {
  const [bmi, setBmi] = useState<BMIResult | null>(null);
  const [formData, setFormData] = useState<User>(user);

  const calculateResults = () => {
    const { weight, height, age, gender, activityLevel, goal } = formData;
    const heightInMeters = height / 100;
    const bmiValue = weight / (heightInMeters * heightInMeters);

    // BMR Calculation (Mifflin-St Jeor Equation)
    let bmr = (10 * weight) + (6.25 * height) - (5 * age);
    bmr = gender === 'male' ? bmr + 5 : bmr - 161;

    // TDEE Multipliers
    const multipliers: Record<ActivityLevel, number> = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9
    };
    const tdee = bmr * multipliers[activityLevel];

    // Goal Adjustments
    let recommendedDailyCalories = tdee;
    if (goal === 'loss') recommendedDailyCalories -= 500;
    if (goal === 'gain') recommendedDailyCalories += 500;

    let category: BMIResult['category'] = 'Normal';
    let suggestions: string[] = [];

    if (bmiValue < 18.5) {
      category = 'Underweight';
      suggestions = ["Prioritize energy-dense foods", "Increase protein to support muscle gain", "Eat 5-6 smaller meals"];
    } else if (bmiValue < 25) {
      category = 'Normal';
      suggestions = ["Maintain balanced macros", "Focus on micronutrient density", "Hydrate consistently"];
    } else if (bmiValue < 30) {
      category = 'Overweight';
      suggestions = ["Moderate carb intake", "Increase fiber (25-30g/day)", "Prioritize lean proteins"];
    } else {
      category = 'Obese';
      suggestions = ["Low glycemic index focus", "Structured portion control", "Consult with a medical professional"];
    }

    setBmi({
      value: Number(bmiValue.toFixed(1)),
      category,
      suggestions,
      recommendedDailyCalories: Math.round(recommendedDailyCalories),
      bmr: Math.round(bmr),
      tdee: Math.round(tdee)
    });
  };

  useEffect(() => {
    calculateResults();
  }, [formData]);

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Underweight': return 'text-amber-500 bg-amber-50';
      case 'Normal': return 'text-emerald-500 bg-emerald-50';
      case 'Overweight': return 'text-orange-500 bg-orange-50';
      case 'Obese': return 'text-rose-500 bg-rose-50';
      default: return 'text-slate-500 bg-slate-50';
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <header>
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Health Assessment</h2>
        <p className="text-slate-500">Update your metrics to receive clinical-grade nutritional insights.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Metric Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <UserIcon size={14} /> Basic Metrics
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Age</label>
                  <input type="number" value={formData.age} onChange={e => setFormData({...formData, age: Number(e.target.value)})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Gender</label>
                  <select value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value as any})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none">
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Height (cm)</label>
                <input type="range" min="120" max="230" value={formData.height} onChange={e => setFormData({...formData, height: Number(e.target.value)})} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600 mb-1" />
                <div className="text-right text-lg font-bold text-slate-800">{formData.height} cm</div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Weight (kg)</label>
                <input type="range" min="30" max="180" step="0.5" value={formData.weight} onChange={e => setFormData({...formData, weight: Number(e.target.value)})} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600 mb-1" />
                <div className="text-right text-lg font-bold text-slate-800">{formData.weight} kg</div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Activity size={14} /> Lifestyle & Goals
              </h3>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Activity Level</label>
                <select value={formData.activityLevel} onChange={e => setFormData({...formData, activityLevel: e.target.value as any})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none">
                  <option value="sedentary">Sedentary (Office job)</option>
                  <option value="light">Lightly Active (1-2 days/wk)</option>
                  <option value="moderate">Moderately Active (3-5 days/wk)</option>
                  <option value="active">Very Active (6-7 days/wk)</option>
                  <option value="very_active">Athlete (2x training/day)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Primary Goal</label>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    {id: 'loss', label: 'Weight Loss'},
                    {id: 'maintenance', label: 'Maintain weight'},
                    {id: 'gain', label: 'Muscle Gain'}
                  ].map(g => (
                    <button 
                      key={g.id}
                      onClick={() => setFormData({...formData, goal: g.id as any})}
                      className={`px-4 py-3 rounded-xl border text-sm font-bold transition-all text-left flex items-center justify-between ${
                        formData.goal === g.id ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {g.label}
                      {formData.goal === g.id && <CheckCircle size={16} />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="md:col-span-2 pt-4 border-t border-slate-100">
               <button 
                onClick={() => onUpdateUser(formData)}
                className="w-full py-4 bg-slate-900 text-white rounded-2xl hover:bg-black transition-all font-bold flex items-center justify-center gap-2"
              >
                Save Health Profile
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Results Sidebar */}
        <div className="space-y-6">
          {bmi && (
            <>
              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">BMI Result</p>
                <div className="text-6xl font-black text-slate-800 mb-4">{bmi.value}</div>
                <div className={`inline-block px-6 py-1.5 rounded-full font-bold text-sm ${getCategoryColor(bmi.category)}`}>
                  {bmi.category}
                </div>
              </div>

              <div className="bg-emerald-600 p-8 rounded-3xl text-white shadow-xl shadow-emerald-100">
                <h4 className="font-black text-xl mb-4 flex items-center gap-2">
                  <Target size={20} /> Targets
                </h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-white/20 pb-2">
                    <span className="text-emerald-100 text-sm">BMR</span>
                    <span className="font-bold">{bmi.bmr} kcal</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/20 pb-2">
                    <span className="text-emerald-100 text-sm">TDEE (Daily Burn)</span>
                    <span className="font-bold">{bmi.tdee} kcal</span>
                  </div>
                  <div className="pt-2">
                    <p className="text-[10px] font-bold uppercase text-emerald-200 mb-1">Recommended Daily Intake</p>
                    <p className="text-4xl font-black">{bmi.recommendedDailyCalories} <span className="text-base font-normal opacity-80">kcal</span></p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default BMICalculator;

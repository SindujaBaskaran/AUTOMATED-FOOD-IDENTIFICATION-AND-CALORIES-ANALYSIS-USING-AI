
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
export type DietType = 'Standard' | 'Vegan' | 'Keto' | 'Paleo' | 'High Protein' | 'Mediterranean';

export interface User {
  id: string;
  name: string;
  email: string;
  height: number; // in cm
  weight: number; // in kg
  age: number;
  gender: 'male' | 'female' | 'other';
  goal: 'loss' | 'maintenance' | 'gain';
  activityLevel: ActivityLevel;
}

export interface FoodLog {
  id: string;
  timestamp: number;
  foodName: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  confidence: number;
  imageUrl?: string;
}

export interface BMIResult {
  value: number;
  category: 'Underweight' | 'Normal' | 'Overweight' | 'Obese';
  suggestions: string[];
  recommendedDailyCalories: number;
  bmr: number;
  tdee: number;
}

export interface DayPlan {
  day: string;
  breakfast: string;
  lunch: string;
  dinner: string;
  snacks: string[];
  totalCalories: number;
}

export interface WeeklyMealPlan {
  dietType: DietType;
  days: DayPlan[];
  macroDistribution: {
    protein: string;
    carbs: string;
    fats: string;
  };
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

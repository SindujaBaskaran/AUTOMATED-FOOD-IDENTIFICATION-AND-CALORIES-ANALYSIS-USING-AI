
import React, { useState } from 'react';
import { User, ActivityLevel } from '../types';
import { Leaf, Mail, Lock, User as UserIcon, Activity, Target } from 'lucide-react';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Auth: React.FC<LoginProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    height: 175,
    weight: 70,
    age: 25,
    gender: 'male' as const,
    goal: 'maintenance' as const,
    activityLevel: 'moderate' as ActivityLevel
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData
    };
    onLogin(user);
  };

  return (
    <div className="min-h-screen bg-emerald-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row max-w-5xl w-full">
        <div className="bg-emerald-600 p-12 text-white md:w-[40%] flex flex-col justify-center items-center text-center">
          <Leaf size={64} className="mb-6" />
          <h2 className="text-5xl font-black mb-4 tracking-tighter">NutriAI</h2>
          <p className="text-emerald-100 text-lg font-medium">
            Clinical-grade nutrition and health tracking powered by Gemini Intelligence.
          </p>
        </div>

        <div className="p-8 md:p-16 md:w-[60%] overflow-y-auto max-h-[90vh]">
          <h3 className="text-3xl font-black text-slate-800 mb-2">
            {isLogin ? 'Welcome Back' : 'Join NutriAI'}
          </h3>
          <p className="text-slate-500 font-medium mb-10">
            {isLogin ? 'Log in to your clinical dashboard.' : 'Start your health transformation today.'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div className="relative">
                <UserIcon className="absolute left-4 top-4 text-slate-400" size={20} />
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            )}
            
            <div className="relative">
              <Mail className="absolute left-4 top-4 text-slate-400" size={20} />
              <input
                type="email"
                placeholder="Email Address"
                required
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium transition-all"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-4 text-slate-400" size={20} />
              <input
                type="password"
                placeholder="Password"
                required
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium transition-all"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>

            {!isLogin && (
              <div className="space-y-6 animate-in slide-in-from-bottom-2">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2 block">Height (cm)</label>
                    <input
                      type="number"
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 font-bold"
                      value={formData.height}
                      onChange={(e) => setFormData({ ...formData, height: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2 block">Weight (kg)</label>
                    <input
                      type="number"
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 font-bold"
                      value={formData.weight}
                      onChange={(e) => setFormData({ ...formData, weight: Number(e.target.value) })}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2 block">Activity Level</label>
                  <select 
                    value={formData.activityLevel}
                    onChange={e => setFormData({...formData, activityLevel: e.target.value as ActivityLevel})}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 font-bold outline-none"
                  >
                    <option value="sedentary">Sedentary</option>
                    <option value="light">Lightly Active</option>
                    <option value="moderate">Moderately Active</option>
                    <option value="active">Active</option>
                    <option value="very_active">Very Active</option>
                  </select>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-emerald-600 text-white font-black py-4 rounded-2xl hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200 flex items-center justify-center gap-2"
            >
              {isLogin ? 'Sign In' : 'Begin Transformation'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-emerald-600 font-bold hover:underline transition-all"
            >
              {isLogin ? "New to NutriAI? Create Account" : 'Existing Member? Sign in'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;

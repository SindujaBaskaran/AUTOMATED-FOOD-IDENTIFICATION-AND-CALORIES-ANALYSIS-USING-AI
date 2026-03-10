
import React from 'react';
import { User, FoodLog } from '../types';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
// Added Utensils to imports
import { Activity, Flame, Target, TrendingUp, Utensils } from 'lucide-react';

interface DashboardProps {
  user: User;
  history: FoodLog[];
}

const Dashboard: React.FC<DashboardProps> = ({ user, history }) => {
  const dailyTarget = 2200; // Mock target
  const today = new Date().setHours(0, 0, 0, 0);
  const todaysLogs = history.filter(h => new Date(h.timestamp).setHours(0, 0, 0, 0) === today);
  const consumedCalories = todaysLogs.reduce((acc, curr) => acc + curr.calories, 0);
  
  const weeklyData = [
    { day: 'Mon', calories: 2100 },
    { day: 'Tue', calories: 1950 },
    { day: 'Wed', calories: 2300 },
    { day: 'Thu', calories: consumedCalories || 2000 },
    { day: 'Fri', calories: 0 },
    { day: 'Sat', calories: 0 },
    { day: 'Sun', calories: 0 },
  ];

  const macroData = [
    { name: 'Protein', value: todaysLogs.reduce((acc, curr) => acc + curr.protein, 0) || 30 },
    { name: 'Carbs', value: todaysLogs.reduce((acc, curr) => acc + curr.carbs, 0) || 50 },
    { name: 'Fats', value: todaysLogs.reduce((acc, curr) => acc + curr.fats, 0) || 20 },
  ];

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b'];

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">Welcome, {user.name}!</h2>
        <p className="text-slate-500">Here's your health summary for today.</p>
      </header>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="bg-orange-50 p-3 rounded-2xl text-orange-600">
            <Flame size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Consumed</p>
            <p className="text-xl font-bold text-slate-800">{consumedCalories} kcal</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="bg-emerald-50 p-3 rounded-2xl text-emerald-600">
            <Target size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Remaining</p>
            <p className="text-xl font-bold text-slate-800">{Math.max(0, dailyTarget - consumedCalories)} kcal</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="bg-blue-50 p-3 rounded-2xl text-blue-600">
            <Activity size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Avg Intake</p>
            <p className="text-xl font-bold text-slate-800">2,100 kcal</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="bg-purple-50 p-3 rounded-2xl text-purple-600">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Goal Progress</p>
            <p className="text-xl font-bold text-slate-800">72%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Weekly Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Weekly Calorie Intake</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="colorCal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="calories" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorCal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Macros Breakdown */}
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Macro Distribution</h3>
          <div className="h-64 flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={macroData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {macroData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex gap-4 mt-4 text-xs font-medium text-slate-500">
              {macroData.map((m, i) => (
                <div key={m.name} className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[i]}}></div>
                  {m.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-800">Recent Food Logs</h3>
          <button className="text-emerald-600 font-semibold text-sm hover:underline">View All</button>
        </div>
        <div className="divide-y divide-slate-50">
          {history.length > 0 ? history.slice(0, 5).map((log) => (
            <div key={log.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center overflow-hidden">
                   {log.imageUrl ? <img src={log.imageUrl} alt={log.foodName} className="w-full h-full object-cover" /> : <Utensils className="text-slate-400" size={20} />}
                </div>
                <div>
                  <p className="font-semibold text-slate-800">{log.foodName}</p>
                  <p className="text-xs text-slate-500">{new Date(log.timestamp).toLocaleTimeString()}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-800">{log.calories} kcal</p>
                <p className="text-xs text-emerald-600 font-medium">{(log.confidence * 100).toFixed(0)}% AI Confidence</p>
              </div>
            </div>
          )) : (
            <div className="p-12 text-center">
              <p className="text-slate-400">No food logs yet. Use the scanner to add some!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

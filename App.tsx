
import React, { useState, useEffect } from 'react';
import { User, FoodLog } from './types';
import Login from './components/Auth';
import Dashboard from './components/Dashboard';
import FoodRecognition from './components/FoodRecognition';
import BMICalculator from './components/BMICalculator';
import DietPlan from './components/DietPlan';
import Chatbot from './components/Chatbot';
import Sidebar from './components/Sidebar';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [foodHistory, setFoodHistory] = useState<FoodLog[]>([]);

  useEffect(() => {
    const savedUser = localStorage.getItem('nutri_user');
    const savedHistory = localStorage.getItem('nutri_history');
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedHistory) setFoodHistory(JSON.parse(savedHistory));
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('nutri_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('nutri_user');
  };

  const addFoodLog = (log: FoodLog) => {
    const updated = [log, ...foodHistory];
    setFoodHistory(updated);
    localStorage.setItem('nutri_history', JSON.stringify(updated));
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard user={user} history={foodHistory} />;
      case 'recognition':
        return <FoodRecognition onFoodIdentified={addFoodLog} />;
      case 'bmi':
        return <BMICalculator user={user} onUpdateUser={handleLogin} />;
      case 'diet':
        return <DietPlan user={user} />;
      case 'chat':
        return <Chatbot user={user} />;
      default:
        return <Dashboard user={user} history={foodHistory} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 flex-col md:flex-row">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout} 
        userName={user.name} 
      />
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;

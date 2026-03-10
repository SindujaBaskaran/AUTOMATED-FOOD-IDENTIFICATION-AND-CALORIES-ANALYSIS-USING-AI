
import React from 'react';
import { 
  LayoutDashboard, 
  Camera, 
  Scale, 
  Utensils, 
  MessageSquare, 
  LogOut,
  Leaf
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  userName: string;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onLogout, userName }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'recognition', label: 'Food Scanner', icon: Camera },
    { id: 'bmi', label: 'BMI Analysis', icon: Scale },
    { id: 'diet', label: 'Meal Plans', icon: Utensils },
    { id: 'chat', label: 'AI Assistant', icon: MessageSquare },
  ];

  return (
    <aside className="w-full md:w-64 bg-white border-b md:border-r border-slate-200 flex flex-col sticky top-0 md:h-screen z-10">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-emerald-500 p-2 rounded-xl text-white">
          <Leaf size={24} />
        </div>
        <h1 className="text-xl font-bold text-slate-800 tracking-tight">NutriAI</h1>
      </div>

      <nav className="flex-1 px-4 flex md:flex-col overflow-x-auto md:overflow-x-hidden gap-1 pb-4 md:pb-0">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                isActive 
                  ? 'bg-emerald-50 text-emerald-600' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200 mt-auto hidden md:block">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
            {userName.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-800 truncate">{userName}</p>
            <p className="text-xs text-slate-500">Free Plan</p>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="w-full mt-2 flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-rose-500 hover:bg-rose-50 transition-colors"
        >
          <LogOut size={20} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

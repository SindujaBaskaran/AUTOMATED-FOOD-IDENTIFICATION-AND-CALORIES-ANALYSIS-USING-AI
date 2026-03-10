import React, { useState, useRef, useEffect } from 'react';
import { User, ChatMessage } from '../types';
import { Send, Bot, User as UserIcon, Sparkles, Loader2 } from 'lucide-react';

interface ChatbotProps {
  user: User;
}

const Chatbot: React.FC<ChatbotProps> = ({ user }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // ⭐ Suggestion questions
  const suggestions = [
    "How much protein do I need daily?",
    "Best breakfast for weight loss?",
    "Healthy Tamil Nadu dinner ideas?",
    "How many calories should I eat?",
    "What are good post-workout foods?",
    "How much water should I drink?"
  ];

  useEffect(() => {
    setMessages([{
      role: 'model',
      text: `Hello ${user.name}! I'm your NutriAI assistant. Ask me anything about diet, calories, or healthy habits.`,
      timestamp: Date.now()
    }]);
  }, [user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // 🔥 Local AI logic
  const getLocalResponse = (msg: string) => {
    const text = msg.toLowerCase();

    if (text.includes('protein')) {
      return `You need roughly ${Math.round(user.weight * 1.2)}g–${Math.round(user.weight * 1.6)}g of protein daily depending on activity level. Good sources include eggs, lentils, chicken, tofu, and paneer.`;
    }

    if (text.includes('weight loss')) {
      return `For healthy weight loss, focus on a calorie deficit, high protein meals, fiber-rich foods, and regular physical activity.`;
    }

    if (text.includes('breakfast')) {
      return `Healthy breakfast ideas: oats, idli with sambar, vegetable omelette, or a smoothie with banana and nuts.`;
    }

    if (text.includes('calorie')) {
      return `Most adults need around 1800–2200 kcal/day depending on age, activity level, and goals.`;
    }

    if (text.includes('water')) {
      return `Aim for around 2–3 liters of water daily. Increase intake if you exercise or live in hot weather.`;
    }

    return `Focus on balanced meals with protein, vegetables, whole grains, and healthy fats. Consistency matters most for long-term health.`;
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage: ChatMessage = {
      role: 'user',
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    setTimeout(() => {
      const botMessage: ChatMessage = {
        role: 'model',
        text: getLocalResponse(userMessage.text),
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, botMessage]);
      setLoading(false);
    }, 700);
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-160px)] flex flex-col">

      <header className="mb-6">
        <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
          AI Assistant
          <div className="bg-emerald-100 text-emerald-600 px-3 py-1 rounded-full text-xs font-bold uppercase flex items-center gap-1">
            <Sparkles size={12} />
            Offline Mode
          </div>
        </h2>
      </header>

      <div className="flex-1 bg-white rounded-3xl border shadow-xl flex flex-col overflow-hidden">

        {/* Chat messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                  msg.role === 'user' ? 'bg-slate-800 text-white' : 'bg-emerald-100 text-emerald-600'
                }`}>
                  {msg.role === 'user' ? <UserIcon size={18} /> : <Bot size={18} />}
                </div>

                <div className={`p-4 rounded-3xl text-sm ${
                  msg.role === 'user'
                    ? 'bg-slate-800 text-white'
                    : 'bg-slate-50 text-slate-700'
                }`}>
                  {msg.text}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex gap-2 text-slate-500 text-sm">
              <Loader2 size={16} className="animate-spin" />
              Assistant is thinking...
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* ⭐ Suggestion buttons */}
        <div className="px-6 pb-3 flex flex-wrap gap-2 border-t pt-4">
          {suggestions.map((q, i) => (
            <button
              key={i}
              onClick={() => setInput(q)}
              className="text-xs font-semibold bg-slate-50 border border-slate-200 px-3 py-2 rounded-full hover:bg-emerald-50 hover:border-emerald-200 transition"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="p-6 border-t flex gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything about nutrition..."
            className="flex-1 bg-slate-50 rounded-2xl px-4 py-3"
          />
          <button className="bg-emerald-600 text-white p-3 rounded-2xl">
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chatbot;

import React, { useState } from 'react';
import RestaurantVocab from './RestaurantVocab';
import RestaurantSentenceBuilder from './RestaurantSentenceBuilder';
import PluralGame from './PluralGame';
import { BookOpen, PenTool, Layers, Menu, X, Utensils } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'vocab' | 'builder' | 'plural'>('vocab');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const tabs = [
    { id: 'vocab', label: 'Dictionary', icon: BookOpen, color: 'text-[#5A5A40]' },
    { id: 'builder', label: 'Sentences', icon: PenTool, color: 'text-orange-500' },
    { id: 'plural', label: 'Plurals', icon: Layers, color: 'text-indigo-500' },
  ];

  return (
    <div className="relative min-h-screen bg-[#f5f5f0] font-sans">
      {/* Mobile Menu Toggle */}
      <button 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="fixed top-6 right-6 z-[100] p-4 bg-white shadow-lg border border-slate-100 rounded-2xl md:hidden text-slate-800 hover:bg-slate-50 transition-all font-bold"
      >
        {isMenuOpen ? <X /> : <span className="flex items-center gap-2 uppercase tracking-widest text-[10px]">Menu <Menu size={16}/></span>}
      </button>

      {/* Navigation Sidebar */}
      <nav className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-100 transition-transform duration-500 md:translate-x-0 shadow-2xl md:shadow-none ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-8 space-y-12">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#f5f5f0] rounded-2xl">
               <Utensils className="w-8 h-8 text-[#5A5A40]" />
            </div>
            <div>
              <h1 className="text-2xl font-black italic tracking-tighter uppercase text-slate-900 leading-none">
                Spanish <span className="text-[#5A5A40]">HUB</span>
              </h1>
              <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]">Restaurant Edition</p>
            </div>
          </div>

          <div className="space-y-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id as any); setIsMenuOpen(false); }}
                className={`w-full p-6 rounded-[2rem] flex items-center gap-4 font-black uppercase tracking-[0.15em] text-[11px] transition-all border-2 ${
                  activeTab === tab.id 
                  ? `bg-[#f5f5f0] border-[#5A5A40]/20 shadow-inner ${tab.color}` 
                  : 'bg-transparent border-transparent text-slate-400 hover:bg-slate-50'
                }`}
              >
                <tab.icon className={`w-6 h-6 ${activeTab === tab.id ? tab.color : 'text-slate-300'}`} />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-8 bg-slate-900 rounded-[3rem] text-white space-y-4 shadow-xl">
             <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Gor & Gayane</p>
             <p className="text-xl font-bold italic tracking-tight leading-tight">Բարի ախորժակ!</p>
             <p className="text-[10px] text-slate-600 font-medium">¡Buen provecho!</p>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="md:ml-72 min-h-screen">
        {activeTab === 'vocab' && <RestaurantVocab />}
        {activeTab === 'builder' && <RestaurantSentenceBuilder />}
        {activeTab === 'plural' && <PluralGame />}
      </main>
    </div>
  );
}

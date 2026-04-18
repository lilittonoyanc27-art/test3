import React from 'react';
import { motion } from 'motion/react';
import { Utensils, Coffee, Pizza, ClipboardList } from 'lucide-react';

interface VocabItem {
  sp: string;
  arm: string;
  category: 'food' | 'drink' | 'service';
}

const VOCAB: VocabItem[] = [
  { sp: 'Sopa', arm: 'Ապուր', category: 'food' },
  { sp: 'Ensalada', arm: 'Աղցան', category: 'food' },
  { sp: 'Carne', arm: 'Միս', category: 'food' },
  { sp: 'Pescado', arm: 'Ձուկ', category: 'food' },
  { sp: 'Pan', arm: 'Հաց', category: 'food' },
  { sp: 'Agua', arm: 'Ջուր', category: 'drink' },
  { sp: 'Zumo', arm: 'Հյութ', category: 'drink' },
  { sp: 'Café', arm: 'Սուրճ', category: 'drink' },
  { sp: 'Té', arm: 'Թեյ', category: 'drink' },
  { sp: 'Leche', arm: 'Կաթ', category: 'drink' },
  { sp: 'Camarero', arm: 'Մատուցող', category: 'service' },
  { sp: 'Mesa', arm: 'Սեղան', category: 'service' },
  { sp: 'Silla', arm: 'Աթոռ', category: 'service' },
  { sp: 'Plato', arm: 'Ափսե', category: 'service' },
  { sp: 'Cuchara', arm: 'Գդալ', category: 'service' },
  { sp: 'Tenedor', arm: 'Պատառաքաղ', category: 'service' },
  { sp: 'Cuchillo', arm: 'Դանակ', category: 'service' },
  { sp: 'Cuenta', arm: 'Հաշիվ', category: 'service' },
];

export default function RestaurantVocab() {
  const categories = [
    { id: 'food', label: 'Ուտեստներ', icon: Utensils, color: 'text-orange-500' },
    { id: 'drink', label: 'Ըմպելիքներ', icon: Coffee, color: 'text-sky-500' },
    { id: 'service', label: 'Սպասարկում', icon: ClipboardList, color: 'text-emerald-500' },
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f0] p-6 md:p-12 font-sans overflow-y-auto">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex p-4 bg-white rounded-full shadow-md mb-4">
            <Utensils className="w-10 h-10 text-[#5A5A40]" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-[#1a1a1a] uppercase italic tracking-tighter">
            Ռեստորանում <br/> <span className="text-[#5A5A40]">En el Restaurante</span>
          </h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Բառապաշար և Արտահայտություններ</p>
        </div>

        {categories.map((cat) => (
          <div key={cat.id} className="space-y-6">
            <div className="flex items-center gap-3 border-b-2 border-slate-200 pb-2">
              <cat.icon className={`w-8 h-8 ${cat.color}`} />
              <h2 className="text-2xl font-black uppercase tracking-widest text-slate-800">{cat.label}</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {VOCAB.filter(v => v.category === cat.id).map((item) => (
                <div
                  key={item.sp}
                  className="bg-white p-6 rounded-[2rem] shadow-sm hover:shadow-md transition-shadow border border-slate-100 flex flex-col items-center text-center group"
                >
                  <p className="text-3xl font-black text-slate-900">{item.sp}</p>
                  <div className="w-8 h-1 bg-slate-100 my-2 rounded-full" />
                  <p className="text-lg font-bold text-[#5A5A40] italic uppercase">{item.arm}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
        
        <div className="p-8 bg-white rounded-[3rem] shadow-sm border border-slate-100 space-y-4">
           <h2 className="text-2xl font-black uppercase text-slate-800 italic">Օգտակար Արտահայտություններ</h2>
           <div className="space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-[#f5f5f0] rounded-2xl gap-2">
                 <p className="text-2xl font-black text-slate-900">La cuenta, por favor.</p>
                 <p className="text-lg font-bold text-[#5A5A40] italic">Հաշիվը, խնդրում եմ:</p>
              </div>
              <div className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-[#f5f5f0] rounded-2xl gap-2">
                 <p className="text-2xl font-black text-slate-900">Quiero una sopa.</p>
                 <p className="text-lg font-bold text-[#5A5A40] italic">Ապուր եմ ուզում:</p>
              </div>
              <div className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-[#f5f5f0] rounded-2xl gap-2">
                 <p className="text-2xl font-black text-slate-900">Está muy rico.</p>
                 <p className="text-lg font-bold text-[#5A5A40] italic">Շատ համեղ է:</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

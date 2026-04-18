import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, CheckCircle2, XCircle, RefreshCcw, ArrowRight, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PluralTask {
  id: number;
  singular: string;
  plural: string;
  armSingular: string;
  armPlural: string;
}

const PLURAL_TASKS: PluralTask[] = [
  { id: 1, singular: 'El plato', plural: 'Los platos', armSingular: 'Ափսեն', armPlural: 'Ափսեները' },
  { id: 2, singular: 'La mesa', plural: 'Las mesas', armSingular: 'Սեղանը', armPlural: 'Սեղանները' },
  { id: 3, singular: 'El tenedor', plural: 'Los tenedores', armSingular: 'Պատառաքաղը', armPlural: 'Պատառաքաղները' },
  { id: 4, singular: 'La ensalada', plural: 'Las ensaladas', armSingular: 'Աղցանը', armPlural: 'Աղցանները' },
  { id: 5, singular: 'El camarero', plural: 'Los camareros', armSingular: 'Մատուցողը', armPlural: 'Մատուցողները' },
  { id: 6, singular: 'El pan', plural: 'Los panes', armSingular: 'Հացը', armPlural: 'Հացերը' },
];

export default function PluralPracticeGame() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  const checkPlural = () => {
    const isCorrect = input.trim().toLowerCase() === PLURAL_TASKS[currentIndex].plural.toLowerCase();
    setFeedback(isCorrect ? 'correct' : 'wrong');
    if (isCorrect) {
       if (currentIndex + 1 === PLURAL_TASKS.length) {
          setTimeout(() => {
             setIsFinished(true);
             confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
          }, 1000);
       }
    }
  };

  const nextTask = () => {
    setCurrentIndex(i => i + 1);
    setInput('');
    setFeedback(null);
  };

  if (isFinished || currentIndex >= PLURAL_TASKS.length) {
    return (
      <div className="min-h-screen bg-[#f5f5f0] flex items-center justify-center p-6 text-center">
        <div className="bg-white p-16 rounded-[4rem] shadow-xl border border-slate-100 max-w-md w-full space-y-8">
          <Layers className="w-32 h-32 text-indigo-500 mx-auto animate-pulse" />
          <h2 className="text-5xl font-black text-slate-900 uppercase italic tracking-tighter">Հրաշալի է!</h2>
          <p className="text-xl text-slate-500 font-bold uppercase tracking-widest">Դու սովորեցիր հոգնակի թվի կազմությունը</p>
          <button 
            onClick={() => { setCurrentIndex(0); setIsFinished(false); setInput(''); setFeedback(null); }}
            className="w-full py-6 bg-indigo-600 rounded-full font-black text-2xl uppercase tracking-widest text-white hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
          >
            Սկսել նորից
          </button>
        </div>
      </div>
    );
  }

  const current = PLURAL_TASKS[currentIndex];

  return (
    <div className="min-h-screen bg-[#f5f5f0] text-[#1a1a1a] p-6 md:p-12 font-sans overflow-y-auto">
      <div className="max-w-3xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex p-4 bg-white rounded-full shadow-sm mb-2 text-indigo-500">
             <Layers className="w-8 h-8" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter">Հոգնակի <span className="text-indigo-600">Թիվ</span></h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-sm italic">Դարձրու բառերը հոգնակի</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {/* Singular Card */}
           <div 
             key={`singular-${currentIndex}`}
             className="bg-white p-12 rounded-[3.5rem] shadow-sm border border-slate-100 text-center space-y-4 relative overflow-hidden"
           >
              <div className="absolute top-0 left-0 w-full h-2 bg-slate-100" />
              <p className="text-xs font-black uppercase tracking-[0.4em] text-slate-400">Եզակի թիվ</p>
              <h3 className="text-5xl font-black text-slate-900">{current.singular}</h3>
              <p className="text-xl font-bold text-slate-400 italic">({current.armSingular})</p>
           </div>

           {/* Input Card */}
           <div className="bg-white p-12 rounded-[3.5rem] shadow-lg border-2 border-indigo-100 text-center space-y-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-indigo-500" />
              <p className="text-xs font-black uppercase tracking-[0.4em] text-indigo-400">Դարձրու հոգնակի</p>
              
              <div className="space-y-4">
                 <input 
                   value={input}
                   onChange={(e) => { setInput(e.target.value); setFeedback(null); }}
                   placeholder="Գրիր այստեղ..."
                   className="w-full text-center text-3xl font-black p-4 bg-slate-50 border-b-4 border-indigo-200 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-200"
                   onKeyDown={(e) => e.key === 'Enter' && checkPlural()}
                 />
                 <p className="text-sm font-bold text-slate-400 italic">Հուշում: {current.armPlural}</p>
              </div>

              {!feedback ? (
                 <button 
                   onClick={checkPlural}
                   disabled={!input.trim()}
                   className="w-full py-5 bg-indigo-600 rounded-full font-black text-xl uppercase tracking-widest text-white shadow-lg shadow-indigo-100 disabled:opacity-50 disabled:shadow-none hover:bg-indigo-700 transition-all"
                 >
                   Ստուգել
                 </button>
              ) : (
                <div 
                  className={`p-6 rounded-3xl flex items-center justify-center gap-4 text-2xl font-black uppercase ${feedback === 'correct' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}
                >
                  {feedback === 'correct' ? <CheckCircle2 className="w-8 h-8" /> : <XCircle className="w-8 h-8" />}
                  {feedback === 'correct' ? 'Ճիշտ է' : 'Սխալ է'}
                </div>
              )}
           </div>
        </div>

        {feedback === 'correct' && currentIndex + 1 < PLURAL_TASKS.length && (
           <button
             onClick={nextTask}
             className="w-full py-6 bg-slate-900 rounded-full font-black text-2xl uppercase tracking-widest text-white flex items-center justify-center gap-4 hover:bg-slate-800 transition-all shadow-xl"
           >
             Հաջորդը <ArrowRight className="w-8 h-8" />
           </button>
        )}
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, RefreshCcw, ArrowRight, Trophy, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Sentence {
  id: number;
  correct: string[];
  translation: string;
}

const SHORT_SENTENCES: Sentence[] = [
  { id: 1, correct: ['Yo', 'quiero', 'agua'], translation: 'Ես ջուր եմ ուզում:' },
  { id: 2, correct: ['La', 'sopa', 'está', 'rica'], translation: 'Ապուրը համեղ է:' },
  { id: 3, correct: ['Dame', 'el', 'pan'], translation: 'Տուր ինձ հացը:' },
  { id: 4, correct: ['La', 'cuenta', 'por', 'favor'], translation: 'Հաշիվը, խնդրում եմ:' },
  { id: 5, correct: ['El', 'camarero', 'es', 'amable'], translation: 'Մատուցողը բարյացակամ է:' },
];

export default function ShortSentenceBuilder() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [shuffledWords, setShuffledWords] = useState<string[]>([]);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (currentIndex < SHORT_SENTENCES.length) {
      const words = [...SHORT_SENTENCES[currentIndex].correct];
      setShuffledWords(words.sort(() => Math.random() - 0.5));
      setSelectedWords([]);
      setFeedback(null);
    } else {
      setIsFinished(true);
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    }
  }, [currentIndex]);

  const handleWordClick = (word: string, index: number) => {
    if (feedback === 'correct') return;
    
    const newSelected = [...selectedWords, word];
    setSelectedWords(newSelected);
    
    const newShuffled = [...shuffledWords];
    newShuffled.splice(index, 1);
    setShuffledWords(newShuffled);

    if (newSelected.length === SHORT_SENTENCES[currentIndex].correct.length) {
      const isCorrect = newSelected.join(' ').toLowerCase() === SHORT_SENTENCES[currentIndex].correct.join(' ').toLowerCase();
      setFeedback(isCorrect ? 'correct' : 'wrong');
    }
  };

  const resetCurrent = () => {
    const words = [...SHORT_SENTENCES[currentIndex].correct];
    setShuffledWords(words.sort(() => Math.random() - 0.5));
    setSelectedWords([]);
    setFeedback(null);
  };

  if (isFinished || currentIndex >= SHORT_SENTENCES.length) {
    return (
      <div className="min-h-screen bg-[#f5f5f0] flex items-center justify-center p-6 text-center">
        <div className="bg-white p-12 rounded-[4rem] shadow-xl border border-slate-100 max-w-lg w-full space-y-8">
          <Trophy className="w-40 h-40 text-yellow-400 mx-auto animate-bounce" />
          <h2 className="text-5xl font-black text-slate-900 uppercase italic tracking-tighter">Ապրես!</h2>
          <p className="text-xl text-slate-500 font-bold uppercase tracking-widest">Դու հավաքեցիր բոլոր նախադասությունները</p>
          <button 
            onClick={() => { setCurrentIndex(0); setIsFinished(false); }}
            className="w-full py-6 bg-[#5A5A40] rounded-full font-black text-2xl uppercase tracking-widest text-white hover:bg-slate-700 transition-all shadow-lg"
          >
            Նորից սկսել
          </button>
        </div>
      </div>
    );
  }

  const current = SHORT_SENTENCES[currentIndex];

  return (
    <div className="min-h-screen bg-[#f5f5f0] text-[#1a1a1a] p-6 md:p-12 font-sans overflow-y-auto">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex p-4 bg-white rounded-full shadow-sm mb-2">
             <Sparkles className="w-8 h-8 text-orange-400" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter">Կառուցիր <span className="text-[#5A5A40]">Նախադասությունը</span></h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-sm italic">Դասավորիր բառերը ճիշտ հերթականությամբ</p>
        </div>

        {/* Translation Hub */}
        <div className="bg-white border-2 border-[#5A5A40]/10 p-10 rounded-[4rem] text-center shadow-sm">
           <p className="text-sm font-black uppercase tracking-[0.5em] text-[#5A5A40] mb-4 opacity-50">Թարգմանություն</p>
           <p className="text-3xl md:text-5xl font-black italic tracking-tighter text-slate-800 leading-tight">"{current.translation}"</p>
        </div>

        {/* Construction Zone */}
        <div className={`min-h-[160px] p-8 bg-white border-4 border-dashed rounded-[4rem] flex flex-wrap gap-4 justify-center items-center transition-all ${feedback === 'correct' ? 'border-emerald-300 bg-emerald-50' : feedback === 'wrong' ? 'border-rose-300 bg-rose-50' : 'border-slate-200'}`}>
          {selectedWords.map((word, i) => (
            <div
              key={`${word}-${i}`}
              className="px-8 py-4 bg-[#5A5A40] rounded-[1.5rem] font-black text-2xl md:text-4xl shadow-md text-white border-b-8 border-slate-900"
            >
              {word}
            </div>
          ))}
          {selectedWords.length === 0 && (
            <p className="text-slate-300 font-black italic uppercase tracking-widest text-2xl opacity-50">Ընտրեք բառերը ստորև</p>
          )}
        </div>

        {/* Word Pool */}
        <div className="flex flex-wrap gap-4 justify-center">
          {shuffledWords.map((word, i) => (
            <button
              key={`${word}-${i}`}
              onClick={() => handleWordClick(word, i)}
              className="px-8 py-4 bg-white hover:bg-slate-50 border-2 border-slate-200 rounded-[1.5rem] font-black text-2xl md:text-4xl transition-all shadow-sm active:shadow-inner"
            >
              {word}
            </button>
          ))}
        </div>

        <div className="flex flex-col items-center gap-8">
           {feedback && (
             <div
               className={`p-10 rounded-[4rem] border-4 flex flex-col items-center gap-6 text-center shadow-xl w-full max-w-md ${feedback === 'correct' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600' : 'bg-rose-500/10 border-rose-500/30 text-rose-600'}`}
             >
               <div className="flex items-center gap-4 text-3xl font-black uppercase italic tracking-tighter">
                 {feedback === 'correct' ? <CheckCircle2 className="w-10 h-10" /> : <XCircle className="w-10 h-10" />}
                 {feedback === 'correct' ? "ՃԻՇՏ Է!" : "ՍԽԱԼ Է, ՓՈՐՁԻՐ ՆՈՐԻՑ"}
               </div>
               <button 
                 onClick={feedback === 'correct' ? () => setCurrentIndex(i => i + 1) : resetCurrent}
                 className={`w-full py-5 rounded-full font-black text-2xl uppercase tracking-widest text-white shadow-lg transition-all flex items-center justify-center gap-3 ${feedback === 'correct' ? 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20' : 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/20'}`}
               >
                 {feedback === 'correct' ? "Հաջորդը" : "Մաքրել"} 
                 {feedback === 'correct' ? <ArrowRight className="w-6 h-6" /> : <RefreshCcw className="w-6 h-6" />}
               </button>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}


import React, { useState, useEffect } from 'react';
import { Participant, DrawMode } from '../types';

interface LuckyDrawProps {
  participants: Participant[];
}

const LuckyDraw: React.FC<LuckyDrawProps> = ({ participants }) => {
  const [mode, setMode] = useState<DrawMode>(DrawMode.NO_REPLACE);
  const [history, setHistory] = useState<Participant[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentWinner, setCurrentWinner] = useState<Participant | null>(null);
  const [availableList, setAvailableList] = useState<Participant[]>([]);

  useEffect(() => {
    setAvailableList([...participants]);
    setHistory([]);
    setCurrentWinner(null);
  }, [participants]);

  const startDraw = () => {
    if (isDrawing) return;
    
    let pool = mode === DrawMode.REPLACE ? participants : availableList;
    
    if (pool.length === 0) {
      alert("名單已抽完！請重新設定或切換模式。");
      return;
    }

    setIsDrawing(true);
    let counter = 0;
    const maxTicks = 20;
    
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * pool.length);
      setCurrentWinner(pool[randomIndex]);
      counter++;
      
      if (counter >= maxTicks) {
        clearInterval(interval);
        const finalWinner = pool[Math.floor(Math.random() * pool.length)];
        setCurrentWinner(finalWinner);
        
        if (mode === DrawMode.NO_REPLACE) {
          setAvailableList(prev => prev.filter(p => p.id !== finalWinner.id));
        }
        
        setHistory(prev => [finalWinner, ...prev]);
        setIsDrawing(false);
      }
    }, 80);
  };

  const reset = () => {
    setAvailableList([...participants]);
    setHistory([]);
    setCurrentWinner(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-2">幸運大抽獎</h2>
          <p className="opacity-80">在 {participants.length} 位參與者中隨機挑選</p>
        </div>
        
        <div className="p-8">
          <div className="flex justify-center gap-4 mb-8">
            <button
              onClick={() => setMode(DrawMode.NO_REPLACE)}
              className={`px-6 py-2 rounded-full border transition-all ${
                mode === DrawMode.NO_REPLACE 
                ? 'bg-blue-600 text-white border-blue-600' 
                : 'bg-white text-gray-600 border-gray-200 hover:border-blue-400'
              }`}
            >
              不重複抽取
            </button>
            <button
              onClick={() => setMode(DrawMode.REPLACE)}
              className={`px-6 py-2 rounded-full border transition-all ${
                mode === DrawMode.REPLACE 
                ? 'bg-blue-600 text-white border-blue-600' 
                : 'bg-white text-gray-600 border-gray-200 hover:border-blue-400'
              }`}
            >
              重複抽取 (放回)
            </button>
          </div>

          <div className="flex flex-col items-center justify-center min-h-[300px] bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 mb-8 p-12">
            {currentWinner ? (
              <div className={`transition-all duration-300 transform ${isDrawing ? 'scale-110 opacity-70' : 'scale-125'}`}>
                <div className="text-sm font-medium text-blue-600 mb-2 uppercase tracking-widest text-center">
                  {isDrawing ? '抽取中...' : '中獎者'}
                </div>
                <div className="text-6xl font-black text-gray-900 drop-shadow-sm text-center">
                  {currentWinner.name}
                </div>
              </div>
            ) : (
              <div className="text-gray-400 flex flex-col items-center">
                <svg className="w-20 h-20 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                </svg>
                <p className="text-xl">點擊按鈕開始抽取</p>
              </div>
            )}
          </div>

          <div className="flex gap-4">
            <button
              onClick={startDraw}
              disabled={isDrawing || (mode === DrawMode.NO_REPLACE && availableList.length === 0)}
              className="flex-grow py-5 bg-blue-600 text-white text-xl font-bold rounded-xl shadow-lg hover:bg-blue-700 active:transform active:scale-95 transition-all disabled:opacity-50"
            >
              {isDrawing ? '抽取中...' : '開始抽取'}
            </button>
            <button
              onClick={reset}
              className="px-6 py-5 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-all"
              title="重置"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>
          
          {mode === DrawMode.NO_REPLACE && (
            <div className="mt-4 text-center text-sm text-gray-500">
              剩餘人數：{availableList.length} / {participants.length}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          抽獎歷史紀錄
        </h3>
        <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
          {history.length > 0 ? (
            history.map((winner, idx) => (
              <div key={`${winner.id}-${idx}`} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100 animate-fadeIn">
                <span className="font-medium text-gray-700">{winner.name}</span>
                <span className="text-xs text-gray-400"># {history.length - idx}</span>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-400 text-sm italic">
              暫無抽獎紀錄
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LuckyDraw;

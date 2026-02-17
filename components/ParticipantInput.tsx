
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Participant } from '../types';

interface ParticipantInputProps {
  participants: Participant[];
  onUpdate: (list: Participant[]) => void;
  onProceed: () => void;
}

const ParticipantInput: React.FC<ParticipantInputProps> = ({ participants, onUpdate, onProceed }) => {
  const [text, setText] = useState('');
  const isInternalUpdate = useRef(false);

  useEffect(() => {
    if (!isInternalUpdate.current) {
      setText(participants.map(p => p.name).join('\n'));
    }
    isInternalUpdate.current = false;
  }, [participants]);

  const duplicates = useMemo(() => {
    const counts: Record<string, number> = {};
    const dups = new Set<string>();
    participants.forEach(p => {
      counts[p.name] = (counts[p.name] || 0) + 1;
      if (counts[p.name] > 1) dups.add(p.name);
    });
    return dups;
  }, [participants]);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setText(val);
    isInternalUpdate.current = true;
    updateParticipantsFromText(val);
  };

  const updateParticipantsFromText = (val: string) => {
    const names = val.split(/[\n,]/).map(n => n.trim()).filter(n => n !== '');
    const newList = names.map((name, index) => ({
      id: `p-${index}-${Date.now()}`,
      name
    }));
    onUpdate(newList);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const names = content.split(/[\n\r,]/).map(n => n.trim()).filter(n => n !== '');
      const newList = names.map((name, index) => ({
        id: `p-${index}-${Date.now()}`,
        name
      }));
      isInternalUpdate.current = false;
      onUpdate(newList);
      setText(names.join('\n'));
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const loadMockData = () => {
    const mockNames = [
      "陳大文", "李小美", "張三", "李四", "王五", "趙六", "孫七", "周八", 
      "吳九", "鄭十", "林志穎", "周杰倫", "蔡依林", "張惠妹", "劉德華", "郭富城",
      "陳小春", "應采兒", "陳大文" // Added a duplicate for demo
    ];
    isInternalUpdate.current = false;
    setText(mockNames.join('\n'));
    updateParticipantsFromText(mockNames.join('\n'));
  };

  const removeDuplicates = () => {
    const seen = new Set();
    const uniqueNames: string[] = [];
    participants.forEach(p => {
      if (!seen.has(p.name)) {
        seen.add(p.name);
        uniqueNames.push(p.name);
      }
    });
    const cleanedText = uniqueNames.join('\n');
    setText(cleanedText);
    isInternalUpdate.current = false;
    updateParticipantsFromText(cleanedText);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">輸入參與者名單</h2>
            <p className="text-gray-500 text-sm">輸入姓名列表或上傳檔案。</p>
          </div>
          <button 
            onClick={loadMockData}
            className="text-xs font-bold text-blue-600 border border-blue-600 px-3 py-1 rounded hover:bg-blue-50 transition-colors"
          >
            載入模擬名單
          </button>
        </div>
        
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">名單編輯器</label>
            <textarea
              value={text}
              onChange={handleTextChange}
              placeholder="例如：&#10;王小明&#10;李阿花&#10;陳大文"
              className="w-full h-80 p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-sans text-base bg-gray-50/50 resize-none"
            />
          </div>
          
          <div className="md:w-1/3 flex flex-col gap-4">
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">快速操作</label>
            <div className="p-6 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center text-center bg-blue-50/20 hover:bg-blue-50/40 transition-colors cursor-pointer relative group">
              <svg className="w-10 h-10 text-blue-400 mb-2 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <p className="text-sm font-medium text-gray-600">上傳 CSV / TXT</p>
              <input 
                type="file" 
                accept=".csv,.txt" 
                onChange={handleFileUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>

            {duplicates.size > 0 && (
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl">
                <div className="flex items-center gap-2 text-amber-800 font-bold mb-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <span>偵測到重複姓名</span>
                </div>
                <p className="text-amber-700 text-xs mb-3">發現 {duplicates.size} 個重複項目，可能會影響分組公平性。</p>
                <button 
                  onClick={removeDuplicates}
                  className="w-full py-2 bg-amber-600 text-white text-xs font-bold rounded-lg hover:bg-amber-700 transition-colors"
                >
                  一鍵移除重複姓名
                </button>
              </div>
            )}
            
            <div className="bg-blue-600 p-6 rounded-xl text-white shadow-lg shadow-blue-200 mt-auto">
              <h3 className="font-bold mb-1">名單統計</h3>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-4xl font-black">{participants.length}</span>
                <span className="text-blue-200 text-sm">位參與者</span>
              </div>
              <button
                onClick={onProceed}
                disabled={participants.length === 0}
                className="w-full mt-4 py-3 bg-white text-blue-600 font-bold rounded-lg shadow-sm hover:bg-blue-50 transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                下一步：前往抽獎
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {participants.length > 0 && (
        <div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-1">即時預覽 (僅顯示前 24 位)</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {participants.slice(0, 24).map((p, idx) => {
              const isDuplicate = duplicates.has(p.name);
              return (
                <div 
                  key={`${p.id}-${idx}`} 
                  className={`relative bg-white px-3 py-2 rounded-lg border text-sm truncate shadow-sm animate-fadeIn ${
                    isDuplicate ? 'border-amber-400 bg-amber-50' : 'border-gray-100'
                  }`}
                >
                  <span className={`${isDuplicate ? 'text-amber-500' : 'text-blue-300'} mr-2 font-mono text-xs`}>{idx + 1}</span>
                  <span className={isDuplicate ? 'text-amber-800 font-medium' : 'text-gray-600'}>{p.name}</span>
                  {isDuplicate && (
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                    </span>
                  )}
                </div>
              );
            })}
            {participants.length > 24 && (
              <div className="bg-gray-100 px-3 py-2 rounded-lg border border-gray-200 text-sm text-gray-400 italic flex items-center justify-center">
                還有 {participants.length - 24} 位...
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ParticipantInput;

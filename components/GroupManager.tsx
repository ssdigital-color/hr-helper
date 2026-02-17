
import React, { useState } from 'react';
import { Participant, Group } from '../types';
import { generateGroupNames } from '../services/geminiService';
import Visualizer from './Visualizer';

interface GroupManagerProps {
  participants: Participant[];
}

const GroupManager: React.FC<GroupManagerProps> = ({ participants }) => {
  const [groupSize, setGroupSize] = useState(4);
  const [groups, setGroups] = useState<Group[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const performGrouping = async () => {
    if (groupSize < 1) return;
    setIsProcessing(true);
    
    // Shuffle
    const shuffled = [...participants].sort(() => Math.random() - 0.5);
    const numGroups = Math.ceil(shuffled.length / groupSize);
    
    // AI names
    const names = await generateGroupNames(numGroups);
    
    const newGroups: Group[] = [];
    for (let i = 0; i < numGroups; i++) {
      const members = shuffled.slice(i * groupSize, (i + 1) * groupSize);
      newGroups.push({
        id: `g-${i}`,
        name: names[i] || `小組 ${i + 1}`,
        members
      });
    }
    
    setGroups(newGroups);
    setIsProcessing(false);
  };

  const downloadCSV = () => {
    if (groups.length === 0) return;

    // Build CSV content
    const headers = ["小組名稱", "姓名"];
    const rows = groups.flatMap(group => 
      group.members.map(member => [group.name, member.name])
    );
    
    const csvContent = [
      headers.join(","),
      ...rows.map(r => r.join(","))
    ].join("\n");

    // Create Blob and download
    const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `分組結果_${new Date().toLocaleDateString()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">智能分組工具</h2>
          <p className="text-gray-500">設定每組人數，系統將為您隨機分配並生成創意隊名。</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <label className="text-xs text-gray-500 mb-1 uppercase font-bold tracking-wider">每組人數</label>
            <input 
              type="number" 
              min="2" 
              max={participants.length}
              value={groupSize} 
              onChange={(e) => setGroupSize(parseInt(e.target.value) || 2)}
              className="w-24 p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-center font-bold"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={performGrouping}
              disabled={isProcessing}
              className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all shadow-md active:transform active:scale-95 disabled:opacity-50"
            >
              {isProcessing ? '分組中...' : '開始自動分組'}
            </button>
            {groups.length > 0 && (
              <button
                onClick={downloadCSV}
                className="p-3 bg-emerald-500 text-white font-bold rounded-lg hover:bg-emerald-600 transition-all shadow-md active:transform active:scale-95"
                title="下載分組記錄 (CSV)"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>

      {groups.length > 0 && (
        <Visualizer groups={groups} />
      )}
      
      {groups.length === 0 && !isProcessing && (
        <div className="bg-gray-100 rounded-2xl h-80 flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200">
          <svg className="w-16 h-16 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <p className="text-lg">尚未產生分組結果</p>
        </div>
      )}
    </div>
  );
};

export default GroupManager;

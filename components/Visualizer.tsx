
import React from 'react';
import { Group } from '../types';

interface VisualizerProps {
  groups: Group[];
}

const Visualizer: React.FC<VisualizerProps> = ({ groups }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
      {groups.map((group, idx) => (
        <div 
          key={group.id} 
          className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow group-hover"
        >
          <div className={`p-4 bg-gradient-to-r ${getColors(idx)} text-white`}>
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg truncate pr-2">{group.name}</h3>
              <span className="bg-white/20 px-2 py-1 rounded text-xs font-mono">
                {group.members.length} 人
              </span>
            </div>
          </div>
          <div className="p-4 space-y-2 bg-gray-50/50">
            {group.members.map((member, mIdx) => (
              <div 
                key={member.id} 
                className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm flex items-center gap-3 transition-all hover:border-blue-300 hover:translate-x-1"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${getInitialColors(mIdx)}`}>
                  {member.name.charAt(0)}
                </div>
                <span className="text-gray-700 font-medium">{member.name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

function getColors(idx: number) {
  const gradients = [
    'from-blue-500 to-indigo-600',
    'from-emerald-500 to-teal-600',
    'from-rose-500 to-pink-600',
    'from-amber-500 to-orange-600',
    'from-violet-500 to-purple-600',
    'from-cyan-500 to-blue-600',
  ];
  return gradients[idx % gradients.length];
}

function getInitialColors(idx: number) {
  const themes = [
    'bg-blue-100 text-blue-600',
    'bg-green-100 text-green-600',
    'bg-red-100 text-red-600',
    'bg-yellow-100 text-yellow-600',
    'bg-purple-100 text-purple-600',
  ];
  return themes[idx % themes.length];
}

export default Visualizer;


import React, { useState, useCallback } from 'react';
import { Participant, AppView } from './types';
import Header from './components/Header';
import ParticipantInput from './components/ParticipantInput';
import LuckyDraw from './components/LuckyDraw';
import GroupManager from './components/GroupManager';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('input');
  const [participants, setParticipants] = useState<Participant[]>([]);

  const handleSetParticipants = useCallback((newList: Participant[]) => {
    setParticipants(newList);
  }, []);

  const navigate = (newView: AppView) => {
    if (participants.length === 0 && newView !== 'input') {
      alert("請先輸入或上傳名單！");
      return;
    }
    setView(newView);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentView={view} onNavigate={navigate} />
      
      <main className="flex-grow container mx-auto px-4 py-8 max-w-6xl">
        {view === 'input' && (
          <ParticipantInput 
            participants={participants} 
            onUpdate={handleSetParticipants} 
            onProceed={() => navigate('draw')}
          />
        )}
        
        {view === 'draw' && (
          <LuckyDraw 
            participants={participants} 
          />
        )}
        
        {view === 'group' && (
          <GroupManager 
            participants={participants} 
          />
        )}
      </main>

      <footer className="bg-white border-t py-4 text-center text-gray-500 text-sm">
        © 2024 HR Talent Hub - 專業人事輔助系統
      </footer>
    </div>
  );
};

export default App;

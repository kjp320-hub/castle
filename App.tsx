import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChapterContent from './components/ChapterContent';
import { Chapter } from './types';
import { Flame } from 'lucide-react';

const App: React.FC = () => {
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);

  return (
    <div className="flex h-screen bg-metal-900 text-metal-100 overflow-hidden selection:bg-heat-500/30">
      <Sidebar 
        selectedChapterId={selectedChapter?.id || null} 
        onSelectChapter={setSelectedChapter} 
      />

      <main className="flex-1 h-full overflow-y-auto relative custom-scrollbar">
        <div className="p-6 md:p-12 mt-16 md:mt-0">
          {selectedChapter ? (
            <ChapterContent chapter={selectedChapter} />
          ) : (
            // Welcome Screen
            <div className="flex flex-col items-center justify-center h-[80vh] text-center max-w-2xl mx-auto">
              <div className="relative mb-8 group cursor-default">
                <div className="absolute -inset-1 bg-gradient-to-r from-heat-600 to-orange-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative p-6 bg-metal-800 ring-1 ring-metal-700/50 rounded-full">
                    <Flame size={64} className="text-heat-500" />
                </div>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                용접 야금학 <br/>
                <span className="text-metal-500 text-3xl font-normal">공정 및 재료 과학</span>
              </h2>
              
              <p className="text-lg text-metal-400 mb-12 leading-relaxed">
                사이드바에서 챕터를 선택하여 융해 용접의 과학, 
                응고 역학, 그리고 미세 조직의 변태 과정을 탐구해보세요.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-3xl">
                <div className="p-4 bg-metal-800/50 border border-metal-700 rounded-lg">
                    <div className="text-heat-500 font-bold mb-1">AI 기반</div>
                    <div className="text-xs text-metal-400">동적 콘텐츠 생성</div>
                </div>
                <div className="p-4 bg-metal-800/50 border border-metal-700 rounded-lg">
                    <div className="text-blue-400 font-bold mb-1">상호작용</div>
                    <div className="text-xs text-metal-400">퀴즈 및 평가</div>
                </div>
                <div className="p-4 bg-metal-800/50 border border-metal-700 rounded-lg">
                    <div className="text-emerald-400 font-bold mb-1">체계적 구성</div>
                    <div className="text-xs text-metal-400">표준 커리큘럼 기반</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
import React, { useState } from 'react';
import { Chapter } from '../types';
import { CHAPTERS } from '../constants';
import { Flame, ChevronRight, Menu, X, Atom, Layers, ShieldAlert } from 'lucide-react';

interface SidebarProps {
  selectedChapterId: string | null;
  onSelectChapter: (chapter: Chapter) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ selectedChapterId, onSelectChapter }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const getIconForSection = (section: string) => {
    switch (section) {
      case 'fundamentals': return <Atom size={16} />;
      case 'process': return <Flame size={16} />;
      case 'microstructure': return <Layers size={16} />;
      case 'defects': return <ShieldAlert size={16} />;
      default: return <Flame size={16} />;
    }
  };

  const getSectionTitle = (section: string) => {
    switch (section) {
      case 'fundamentals': return '기초 이론';
      case 'process': return '공정 원리';
      case 'microstructure': return '미세 조직';
      case 'defects': return '결함 및 응용';
      default: return section;
    }
  };

  const renderChapterList = () => (
    <div className="space-y-8">
      {['fundamentals', 'process', 'microstructure', 'defects'].map((section) => {
        const sectionChapters = CHAPTERS.filter(c => c.section === section);
        if (sectionChapters.length === 0) return null;

        return (
          <div key={section}>
            <h3 className="px-4 text-xs font-bold text-metal-500 uppercase tracking-widest mb-3 flex items-center gap-2">
              {getIconForSection(section)}
              {getSectionTitle(section)}
            </h3>
            <div className="space-y-1">
              {sectionChapters.map((chapter) => (
                <button
                  key={chapter.id}
                  onClick={() => {
                    onSelectChapter(chapter);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 text-sm transition-all duration-200 border-l-4 flex justify-between group ${
                    selectedChapterId === chapter.id
                      ? 'bg-metal-800 border-heat-500 text-white shadow-lg'
                      : 'border-transparent text-metal-400 hover:bg-metal-800/50 hover:text-metal-200 hover:border-metal-600'
                  }`}
                >
                  <span className="line-clamp-1 font-medium">{chapter.title}</span>
                  {selectedChapterId === chapter.id && <ChevronRight size={16} className="text-heat-500" />}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      {/* Mobile Toggle */}
      <div className="md:hidden fixed top-0 left-0 w-full bg-metal-900 z-50 border-b border-metal-800 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-white font-bold">
            <Flame className="text-heat-500" />
            <span>용접 야금학</span>
        </div>
        <button onClick={toggleMenu} className="text-white">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar Container */}
      <aside 
        className={`fixed md:static inset-y-0 left-0 z-40 w-72 bg-metal-900 border-r border-metal-800 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 overflow-y-auto custom-scrollbar`}
      >
        <div className="p-6 sticky top-0 bg-metal-900 z-10 border-b border-metal-800 mb-6">
          <div className="flex items-center gap-3 text-white mb-1">
            <div className="p-2 bg-heat-600 rounded-lg shadow-lg shadow-heat-600/20">
              <Flame size={24} className="text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">용접<br/>야금학</h1>
            </div>
          </div>
          <p className="text-xs text-metal-500 mt-2">공정 및 재료 과학</p>
        </div>

        <nav className="pb-10">
            {renderChapterList()}
        </nav>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-30 md:hidden backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
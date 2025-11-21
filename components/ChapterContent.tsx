import React, { useState, useEffect } from 'react';
import { Chapter } from '../types';
import { fetchChapterContent, fetchQuizForChapter } from '../services/geminiService';
import MarkdownRenderer from './MarkdownRenderer';
import { BookOpen, Brain, Loader2, FileText, FlaskConical } from 'lucide-react';

interface ChapterContentProps {
  chapter: Chapter;
}

const ChapterContent: React.FC<ChapterContentProps> = ({ chapter }) => {
  const [content, setContent] = useState<string>('');
  const [keyPoints, setKeyPoints] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'read' | 'quiz'>('read');
  const [quizContent, setQuizContent] = useState<string>('');
  const [quizLoading, setQuizLoading] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;
    
    const loadContent = async () => {
      setLoading(true);
      setContent('');
      setKeyPoints([]);
      setActiveTab('read');
      setQuizContent(''); // Reset quiz when chapter changes

      try {
        const data = await fetchChapterContent(chapter);
        if (isMounted) {
          setContent(data.content);
          setKeyPoints(data.keyPoints);
        }
      } catch (err) {
        console.error(err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadContent();

    return () => {
      isMounted = false;
    };
  }, [chapter]);

  const handleLoadQuiz = async () => {
    setActiveTab('quiz');
    if (!quizContent && !quizLoading) {
      setQuizLoading(true);
      try {
        const quiz = await fetchQuizForChapter(chapter);
        setQuizContent(quiz);
      } finally {
        setQuizLoading(false);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-metal-400 animate-pulse">
        <Loader2 size={48} className="animate-spin mb-4 text-heat-500" />
        <p className="text-lg">야금학 개념 분석 중...</p>
        <p className="text-sm mt-2">AI 교수님께 자문 구하는 중</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pb-20">
      {/* Header */}
      <header className="mb-8 border-b border-metal-700 pb-6">
        <div className="flex items-center gap-2 text-heat-500 mb-2 uppercase tracking-wider text-xs font-bold">
          <BookOpen size={16} />
          <span>챕터 {chapter.id === 'intro' ? '01' : chapter.id.toUpperCase()}</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{chapter.title}</h1>
        <p className="text-xl text-metal-400">{chapter.description}</p>
      </header>

      {/* Key Points Card */}
      {keyPoints.length > 0 && (
        <div className="bg-metal-800/50 border border-metal-700 rounded-xl p-6 mb-10">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <FlaskConical className="text-blue-400" size={20} />
            핵심 개념
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {keyPoints.map((point, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-heat-500 mt-2.5 flex-shrink-0" />
                <span className="text-metal-300 text-sm leading-relaxed">{point}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b border-metal-700">
        <button
          onClick={() => setActiveTab('read')}
          className={`pb-3 px-4 font-medium transition-colors flex items-center gap-2 ${
            activeTab === 'read'
              ? 'text-heat-500 border-b-2 border-heat-500'
              : 'text-metal-400 hover:text-metal-200'
          }`}
        >
          <FileText size={18} />
          학습하기
        </button>
        <button
          onClick={handleLoadQuiz}
          className={`pb-3 px-4 font-medium transition-colors flex items-center gap-2 ${
            activeTab === 'quiz'
              ? 'text-heat-500 border-b-2 border-heat-500'
              : 'text-metal-400 hover:text-metal-200'
          }`}
        >
          <Brain size={18} />
          퀴즈 풀기
        </button>
      </div>

      {/* Content Area */}
      <div className="min-h-[400px]">
        {activeTab === 'read' ? (
          <article className="prose prose-invert prose-lg max-w-none">
            <MarkdownRenderer content={content} />
          </article>
        ) : (
          <div className="bg-metal-800 rounded-xl p-8 border border-metal-700">
             {quizLoading ? (
                <div className="flex flex-col items-center justify-center py-12 text-metal-400">
                  <Loader2 size={32} className="animate-spin mb-3 text-heat-500" />
                  <p>학습 내용을 바탕으로 문제를 생성하고 있습니다...</p>
                </div>
             ) : (
               <article className="prose prose-invert prose-lg max-w-none">
                 <MarkdownRenderer content={quizContent} />
               </article>
             )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChapterContent;
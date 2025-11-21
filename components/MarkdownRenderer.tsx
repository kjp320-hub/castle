import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

// A lightweight parser to handle basic markdown elements needed for educational text
const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  // Fix: Use React.ReactNode[] instead of JSX.Element[] to avoid namespace issues
  let listBuffer: React.ReactNode[] = [];
  let inList = false;

  const flushList = (key: string) => {
    if (inList && listBuffer.length > 0) {
      elements.push(
        <ul key={`ul-${key}`} className="list-disc list-inside mb-4 ml-4 space-y-2 text-metal-300">
          {listBuffer}
        </ul>
      );
      listBuffer = [];
      inList = false;
    }
  };

  const processLine = (line: string): React.ReactNode => {
    // Bold parsing
    const parts = line.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="text-heat-500 font-semibold">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  lines.forEach((line, index) => {
    const trimLine = line.trim();
    const key = `line-${index}`;

    // Headings
    if (trimLine.startsWith('### ')) {
      flushList(key);
      elements.push(<h3 key={key} className="text-xl font-bold text-metal-100 mt-6 mb-3">{trimLine.replace('### ', '')}</h3>);
    } else if (trimLine.startsWith('## ')) {
      flushList(key);
      elements.push(<h2 key={key} className="text-2xl font-bold text-white mt-8 mb-4 border-b border-metal-700 pb-2">{trimLine.replace('## ', '')}</h2>);
    } else if (trimLine.startsWith('# ')) {
      flushList(key);
      elements.push(<h1 key={key} className="text-3xl font-extrabold text-white mt-8 mb-6">{trimLine.replace('# ', '')}</h1>);
    }
    // List Items
    else if (trimLine.startsWith('- ') || trimLine.startsWith('* ')) {
      inList = true;
      const text = trimLine.substring(2);
      listBuffer.push(<li key={key}>{processLine(text)}</li>);
    }
    // Paragraphs (non-empty)
    else if (trimLine.length > 0) {
      flushList(key);
      elements.push(<p key={key} className="mb-4 leading-relaxed text-metal-300 text-lg">{processLine(trimLine)}</p>);
    } 
    // Empty lines act as spacers or list terminators
    else {
      flushList(key);
    }
  });

  flushList('end');

  return <div className="markdown-container">{elements}</div>;
};

export default MarkdownRenderer;
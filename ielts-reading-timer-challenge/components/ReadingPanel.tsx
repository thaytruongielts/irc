import React, { useEffect, useRef } from 'react';
import { readingText } from '../data';

interface ReadingPanelProps {
  currentParagraphIndex: number;
  isReviewMode: boolean;
}

const ReadingPanel: React.FC<ReadingPanelProps> = ({ currentParagraphIndex, isReviewMode }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Scroll to the bottom/newest paragraph when index changes
  useEffect(() => {
    if (scrollRef.current && !isReviewMode) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentParagraphIndex, isReviewMode]);

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-slate-100 p-4 border-b border-gray-200">
        <h2 className="text-xl font-bold text-slate-800">{readingText.title}</h2>
        <p className="text-xs text-slate-500 mt-1 uppercase tracking-wide">
          {isReviewMode ? 'Full Passage' : `Paragraph ${currentParagraphIndex + 1} of ${readingText.paragraphs.length}`}
        </p>
      </div>
      
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4">
        {readingText.paragraphs.map((para, index) => {
          // If in review mode, show all. 
          // If not in review mode, only show the current paragraph.
          // NOTE: Per prompt "present paragraph 1... then paragraph 2...". 
          // Usually in these apps, previous context is helpful, but the prompt implies strict focus.
          // However, "Check entire passage" at the end implies strict focus during the test steps.
          // Based on prompt "Displays paragraph 1... then displays paragraph 2", strict display seems requested.
          
          const isVisible = isReviewMode ? true : index === currentParagraphIndex;

          if (!isVisible) return null;

          return (
            <div key={index} className="animate-fadeIn">
              <p className="text-gray-800 leading-relaxed text-lg mb-4">
                <span className="font-bold text-slate-400 mr-2 text-sm select-none">[{index + 1}]</span>
                {para}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ReadingPanel;

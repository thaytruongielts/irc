import React from 'react';
import { Clock, BookOpen, AlertCircle } from 'lucide-react';
import { AppPhase } from '../types';

interface TimerHeaderProps {
  timeLeft: number;
  totalParagraphs: number;
  currentParagraphIndex: number;
  phase: AppPhase;
  isReviewMode: boolean;
  onFinish?: () => void;
}

const TimerHeader: React.FC<TimerHeaderProps> = ({ 
  timeLeft, 
  totalParagraphs, 
  currentParagraphIndex, 
  phase,
  isReviewMode,
  onFinish
}) => {
  
  // Format seconds to MM:SS
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const getPhaseLabel = () => {
    if (isReviewMode) return "Final Review";
    if (phase === 'reading_only') return "Reading Phase";
    if (phase === 'reading_answering') return "Answering Phase";
    return "";
  };

  const getProgressLabel = () => {
    if (isReviewMode) return "Review";
    return `Paragraph ${currentParagraphIndex + 1}/${totalParagraphs}`;
  };

  const isLowTime = timeLeft <= 10;

  return (
    <div className="bg-slate-900 text-white p-4 shadow-lg flex flex-col md:flex-row items-center justify-between gap-4 sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-600 rounded-lg">
          <BookOpen className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-lg leading-tight">IELTS Reading</h1>
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <span className="bg-slate-800 px-2 py-0.5 rounded text-blue-300 font-medium">{getPhaseLabel()}</span>
            <span>•</span>
            <span>{getProgressLabel()}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
         {/* Timer Display */}
        <div className={`flex items-center gap-3 px-4 py-2 rounded-lg font-mono text-xl font-bold transition-colors ${isLowTime ? 'bg-red-500/20 text-red-400 border border-red-500/50 animate-pulse' : 'bg-slate-800 text-emerald-400 border border-slate-700'}`}>
          <Clock className="w-5 h-5" />
          <span>{formatTime(timeLeft)}</span>
        </div>

        {isReviewMode && onFinish && (
             <button 
             onClick={onFinish}
             className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-lg transition-colors flex items-center gap-2 shadow-sm"
           >
             Submit Now
           </button>
        )}
      </div>
    </div>
  );
};

export default TimerHeader;

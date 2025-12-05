import React from 'react';
import { options } from '../data';
import { Check, X } from 'lucide-react';
import { AnswerGroup } from '../types';

interface QuestionPanelProps {
  answers: Record<number, string>;
  onAnswerChange: (id: number, value: string) => void;
  isVisible: boolean;
  isReviewMode: boolean;
  showResults?: boolean;
  answerGroups?: AnswerGroup[];
}

const QuestionPanel: React.FC<QuestionPanelProps> = ({ 
  answers, 
  onAnswerChange, 
  isVisible, 
  isReviewMode,
  showResults = false,
  answerGroups
}) => {
  if (!isVisible && !isReviewMode && !showResults) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-slate-50 border border-dashed border-slate-300 rounded-lg p-8 text-center">
        <div className="bg-blue-100 p-4 rounded-full mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-slate-700">Reading Phase</h3>
        <p className="text-slate-500 mt-2">Read the paragraph carefully. Questions will appear shortly.</p>
      </div>
    );
  }

  // Helper to render an input cell
  const renderInput = (id: number) => {
    const userAnswer = answers[id] || '';
    
    // Find validation logic
    const group = answerGroups?.find(g => g.ids.includes(id));
    const validAnswers = group ? group.validAnswers : [];
    
    const isCorrect = validAnswers.includes(userAnswer);

    return (
      <div className="flex items-center gap-2">
        <div className="relative w-full">
           <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm absolute -left-3 -top-3 shadow-sm z-10 border-2 border-white 
             ${showResults ? (isCorrect ? 'bg-emerald-600 text-white' : 'bg-red-500 text-white') : 'bg-emerald-600 text-white'}
           `}>
            {id}
          </div>
          <select 
            disabled={showResults}
            value={userAnswer}
            onChange={(e) => onAnswerChange(id, e.target.value)}
            className={`w-full p-2 pl-4 border-2 rounded-md appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors
              ${showResults && isCorrect ? 'border-emerald-500 bg-emerald-50 text-emerald-900' : ''}
              ${showResults && !isCorrect ? 'border-red-500 bg-red-50 text-red-900' : 'border-gray-200'}
            `}
          >
            <option value="">Select...</option>
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.value}
              </option>
            ))}
          </select>
          {showResults && (
            <div className="absolute right-2 top-2 pointer-events-none">
              {isCorrect ? <Check className="w-5 h-5 text-emerald-500" /> : <X className="w-5 h-5 text-red-500" />}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-slate-100 p-4 border-b border-gray-200">
        <h2 className="text-lg font-bold text-slate-800">Questions 1-10</h2>
        <p className="text-sm text-slate-600">Complete the table using options A-L.</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        
        {/* Available Options Reference */}
        <div className="mb-6 p-4 bg-yellow-50 rounded-lg border border-yellow-100 text-sm text-slate-700 grid grid-cols-1 md:grid-cols-2 gap-2">
           {options.map(opt => (
             <div key={opt.value} className="flex gap-2">
               <span className="font-bold text-yellow-700 min-w-[20px]">{opt.value}</span>
               <span>{opt.label}</span>
             </div>
           ))}
        </div>

        {/* The Table */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="grid grid-cols-3 bg-gray-100 border-b border-gray-200 font-bold text-slate-700 text-center">
            <div className="p-3"></div>
            <div className="p-3 border-l border-gray-200">Art</div>
            <div className="p-3 border-l border-gray-200">Craft</div>
          </div>

          {/* Row 1: End Product */}
          <div className="grid grid-cols-3 border-b border-gray-200">
            <div className="p-3 font-semibold text-slate-700 flex items-center bg-gray-50">End Product</div>
            <div className="p-3 border-l border-gray-200 space-y-4">
              {renderInput(1)}
              {renderInput(3)}
            </div>
            <div className="p-3 border-l border-gray-200 space-y-4">
              {renderInput(2)}
              {renderInput(4)}
            </div>
          </div>

          {/* Row 2: Act of Creation */}
          <div className="grid grid-cols-3">
            <div className="p-3 font-semibold text-slate-700 flex items-center bg-gray-50">Act of Creation/ Production</div>
            <div className="p-3 border-l border-gray-200 space-y-4">
              {renderInput(5)}
              {renderInput(7)}
              {renderInput(9)}
            </div>
            <div className="p-3 border-l border-gray-200 space-y-4">
              {renderInput(6)}
              {renderInput(8)}
              {renderInput(10)}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default QuestionPanel;
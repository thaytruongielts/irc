import React, { useState, useEffect, useCallback, useMemo } from 'react';
import ReadingPanel from './components/ReadingPanel';
import QuestionPanel from './components/QuestionPanel';
import TimerHeader from './components/TimerHeader';
import { readingText, answerGroups } from './data';
import { AppPhase } from './types';
import { Trophy, RefreshCcw, CheckCircle2 } from 'lucide-react';

const DEFAULT_PARAGRAPH_TIME = 60; // 1 minute
const LONG_PARAGRAPH_TIME = 90; // 1.5 minutes for Paragraph 4
const ANSWERING_TIME = 60; // 1 minute
const REVIEW_TIME = 150; // 2.5 minutes

function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [currentParagraphIndex, setCurrentParagraphIndex] = useState(0);
  const [phase, setPhase] = useState<AppPhase>('reading_only');
  const [timeLeft, setTimeLeft] = useState(DEFAULT_PARAGRAPH_TIME);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const totalParagraphs = readingText.paragraphs.length;

  const getReadingTimeForParagraph = (index: number) => {
    // Paragraph 4 is index 3
    if (index === 3) return LONG_PARAGRAPH_TIME;
    return DEFAULT_PARAGRAPH_TIME;
  };

  const handleNextStep = useCallback(() => {
    // Logic Flow:
    // 1. Reading Paragraph X (60s or 90s) -> 2. Answering Paragraph X (60s) -> 3. Next Paragraph (Reading)
    // After last paragraph answered -> Review Mode (All Text + Questions) (150s) -> Finish

    if (phase === 'reading_only') {
      // Move to answering phase for current paragraph
      setPhase('reading_answering');
      setTimeLeft(ANSWERING_TIME);
    } else if (phase === 'reading_answering') {
      // Check if there are more paragraphs
      if (currentParagraphIndex < totalParagraphs - 1) {
        // Move to next paragraph reading phase
        const nextIndex = currentParagraphIndex + 1;
        setCurrentParagraphIndex(nextIndex);
        setPhase('reading_only');
        setTimeLeft(getReadingTimeForParagraph(nextIndex));
      } else {
        // All paragraphs done, move to Final Review
        setIsReviewMode(true);
        setPhase('review');
        setTimeLeft(REVIEW_TIME);
      }
    } else if (phase === 'review') {
      // Time is up for review
      setIsFinished(true);
      setPhase('finished');
    }
  }, [phase, currentParagraphIndex, totalParagraphs]);

  // Timer Effect
  useEffect(() => {
    if (!hasStarted || isFinished) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleNextStep();
          return 0; // Will be reset by handleNextStep state updates
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [hasStarted, isFinished, handleNextStep]);

  const handleAnswerChange = (id: number, value: string) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  const calculateScore = useMemo(() => {
    let correctCount = 0;
    let totalQuestions = 0;

    answerGroups.forEach(group => {
      totalQuestions += group.ids.length;
      group.ids.forEach(id => {
        const userAnswer = answers[id];
        // Check if the user answer is one of the valid options for this group
        if (userAnswer && group.validAnswers.includes(userAnswer)) {
          correctCount++;
        }
      });
    });

    // Score based on 10 scale
    const finalScore = (correctCount / totalQuestions) * 10;
    return { correctCount, finalScore, total: totalQuestions };
  }, [answers]);

  const startTest = () => {
    setHasStarted(true);
    setCurrentParagraphIndex(0);
    setPhase('reading_only');
    setTimeLeft(getReadingTimeForParagraph(0));
    setIsReviewMode(false);
    setIsFinished(false);
    setAnswers({});
  };

  if (!hasStarted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center border border-slate-200">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">IELTS Reading</h1>
          <p className="text-slate-500 mb-8">Test your comprehension with progressive timing.</p>
          
          <div className="space-y-4 text-left bg-slate-50 p-6 rounded-lg border border-slate-200 mb-8">
            <h3 className="font-semibold text-slate-700">How it works:</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="flex gap-2">
                <span className="font-bold text-blue-500">1.</span>
                <span>Read each paragraph for <strong>60-90s</strong>.</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-blue-500">2.</span>
                <span>Answer questions related to it for <strong>60s</strong>.</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-blue-500">3.</span>
                <span>Repeat for all 7 paragraphs.</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-blue-500">4.</span>
                <span>Review full text and answers for <strong>2.5 minutes</strong>.</span>
              </li>
            </ul>
          </div>

          <button 
            onClick={startTest}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
          >
            Start Test
          </button>
        </div>
      </div>
    );
  }

  if (isFinished) {
    const { correctCount, finalScore, total } = calculateScore;
    
    return (
      <div className="min-h-screen bg-slate-100 flex flex-col">
        <div className="bg-white border-b border-gray-200 p-6 shadow-sm z-10 sticky top-0">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-800">Test Results</h1>
            <button 
              onClick={startTest}
              className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors"
            >
              <RefreshCcw className="w-4 h-4" />
              Try Again
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Score Card */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
                <div className="inline-flex items-center justify-center p-4 bg-yellow-100 rounded-full mb-6">
                  <Trophy className="w-12 h-12 text-yellow-600" />
                </div>
                <h2 className="text-4xl font-black text-slate-800 mb-2">{finalScore.toFixed(1)}<span className="text-lg text-slate-400 font-medium">/10</span></h2>
                <p className="text-slate-500 font-medium">Your Score</p>
                <div className="mt-6 pt-6 border-t border-gray-100 flex justify-between text-sm">
                  <span className="text-slate-600">Correct Answers:</span>
                  <span className="font-bold text-emerald-600">{correctCount} / {total}</span>
                </div>
              </div>
              
              <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                <h3 className="font-bold text-blue-900 mb-2">Review Mode</h3>
                <p className="text-sm text-blue-700">Scroll through the text and questions on the right to see where you made mistakes.</p>
              </div>
            </div>

            {/* Content Review */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col h-[800px]">
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200 h-full">
                 <div className="h-full overflow-hidden">
                   <ReadingPanel currentParagraphIndex={0} isReviewMode={true} />
                 </div>
                 <div className="h-full overflow-hidden">
                   <QuestionPanel 
                     answers={answers} 
                     onAnswerChange={() => {}} 
                     isVisible={true} 
                     isReviewMode={true} 
                     showResults={true}
                     answerGroups={answerGroups}
                   />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col overflow-hidden">
      <TimerHeader 
        timeLeft={timeLeft} 
        totalParagraphs={totalParagraphs}
        currentParagraphIndex={currentParagraphIndex}
        phase={phase}
        isReviewMode={isReviewMode}
        onFinish={() => {
          setIsFinished(true);
          setPhase('finished');
        }}
      />

      <main className="flex-1 p-2 md:p-4 overflow-hidden">
        <div className="max-w-8xl mx-auto h-full grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Left Column: Reading Text */}
          <div className="h-full overflow-hidden rounded-xl shadow-sm">
            <ReadingPanel 
              currentParagraphIndex={currentParagraphIndex} 
              isReviewMode={isReviewMode} 
            />
          </div>

          {/* Right Column: Questions */}
          <div className="h-full overflow-hidden rounded-xl shadow-sm">
            <QuestionPanel 
              answers={answers}
              onAnswerChange={handleAnswerChange}
              isVisible={phase === 'reading_answering'}
              isReviewMode={isReviewMode}
            />
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;
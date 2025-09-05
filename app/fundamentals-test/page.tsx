'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Clock, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import { fundamentalsQuestions } from '@/data/fundamentals-questions';

type Answer = {
  questionId: number;
  selectedAnswer: string;
  isCorrect: boolean;
};

export default function FundamentalsTest() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [timeSpent, setTimeSpent] = useState(0);

  const question = fundamentalsQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / fundamentalsQuestions.length) * 100;

  useEffect(() => {
    if (!startTime) {
      setStartTime(new Date());
    }
  }, [startTime]);

  useEffect(() => {
    // Load saved progress
    const savedAnswers = localStorage.getItem('fundamentals-answers');
    const savedQuestion = localStorage.getItem('fundamentals-current');
    
    if (savedAnswers) {
      setAnswers(JSON.parse(savedAnswers));
    }
    if (savedQuestion) {
      setCurrentQuestion(parseInt(savedQuestion));
    }
  }, []);

  useEffect(() => {
    // Save progress
    if (answers.length > 0) {
      localStorage.setItem('fundamentals-answers', JSON.stringify(answers));
    }
    localStorage.setItem('fundamentals-current', currentQuestion.toString());
  }, [answers, currentQuestion]);

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer) return;

    const isCorrect = selectedAnswer === question.correctAnswer;
    const newAnswer: Answer = {
      questionId: currentQuestion,
      selectedAnswer,
      isCorrect
    };

    const updatedAnswers = [...answers];
    const existingAnswerIndex = answers.findIndex(a => a.questionId === currentQuestion);
    
    if (existingAnswerIndex >= 0) {
      updatedAnswers[existingAnswerIndex] = newAnswer;
    } else {
      updatedAnswers.push(newAnswer);
    }

    setAnswers(updatedAnswers);
    setShowFeedback(true);

    setTimeout(() => {
      if (currentQuestion < fundamentalsQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer('');
        setShowFeedback(false);
      } else {
        completeTest(updatedAnswers);
      }
    }, 2000);
  };

  const completeTest = (finalAnswers: Answer[]) => {
    const correctAnswers = finalAnswers.filter(a => a.isCorrect).length;
    const finalScore = Math.round((correctAnswers / fundamentalsQuestions.length) * 100);
    const endTime = new Date();
    const totalTime = startTime ? Math.round((endTime.getTime() - startTime.getTime()) / 1000 / 60) : 0;
    
    setScore(finalScore);
    setTimeSpent(totalTime);
    setIsCompleted(true);
    
    // Clear saved progress
    localStorage.removeItem('fundamentals-answers');
    localStorage.removeItem('fundamentals-current');
  };

  const goToPrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      const prevAnswer = answers.find(a => a.questionId === currentQuestion - 1);
      setSelectedAnswer(prevAnswer?.selectedAnswer || '');
      setShowFeedback(false);
    }
  };

  const goToNext = () => {
    if (currentQuestion < fundamentalsQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      const nextAnswer = answers.find(a => a.questionId === currentQuestion + 1);
      setSelectedAnswer(nextAnswer?.selectedAnswer || '');
      setShowFeedback(false);
    }
  };

  const resetTest = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedAnswer('');
    setShowFeedback(false);
    setIsCompleted(false);
    setScore(0);
    setStartTime(new Date());
    setTimeSpent(0);
    localStorage.removeItem('fundamentals-answers');
    localStorage.removeItem('fundamentals-current');
  };

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-8 text-white text-center">
              <CheckCircle className="h-16 w-16 mx-auto mb-4" />
              <h1 className="text-3xl font-bold mb-2">تم إكمال الاختبار!</h1>
              <p className="text-green-100">مبروك على إتمام اختبار الأساسيات</p>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{score}%</div>
                  <p className="text-gray-600">النتيجة النهائية</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">{answers.filter(a => a.isCorrect).length}</div>
                  <p className="text-gray-600">إجابة صحيحة من {fundamentalsQuestions.length}</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">{timeSpent}</div>
                  <p className="text-gray-600">دقيقة</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-6 mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">مراجعة الإجابات</h3>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {fundamentalsQuestions.map((q, index) => {
                    const userAnswer = answers.find(a => a.questionId === index);
                    return (
                      <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border">
                        <div className="flex-1">
                          <p className="text-sm text-gray-900 mb-1">س{index + 1}: {q.question}</p>
                          <p className="text-xs text-gray-600">
                            إجابتك: {userAnswer?.selectedAnswer || 'لم يتم الإجابة'}
                          </p>
                          {userAnswer && !userAnswer.isCorrect && (
                            <p className="text-xs text-green-600">الإجابة الصحيحة: {q.correctAnswer}</p>
                          )}
                        </div>
                        <div className="ml-4">
                          {userAnswer?.isCorrect ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          ) : (
                            <XCircle className="h-5 w-5 text-red-500" />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={resetTest}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <RotateCcw className="h-5 w-5" />
                  <span>إعادة المحاولة</span>
                </button>
                <Link
                  href="/"
                  className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <span>العودة للرئيسية</span>
                </Link>
                <Link
                  href="/problem-solving-test"
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-600 text-white py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-700 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <span>اختبار حل المسائل</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">اختبار الأساسيات</h1>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Clock className="h-4 w-4" />
              <span>السؤال {currentQuestion + 1} من {fundamentalsQuestions.length}</span>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
            <div 
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600 text-center">{progress.toFixed(0)}% مكتمل</p>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mb-8">
          <div className="p-8">
            <div className="mb-6">
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">
                {question.category}
              </span>
              <h2 className="text-xl font-semibold text-gray-900 leading-relaxed">
                {question.question}
              </h2>
            </div>

            {question.code && (
              <div className="bg-gray-900 rounded-lg p-4 mb-6">
                <pre className="text-green-400 text-sm overflow-x-auto">
                  <code>{question.code}</code>
                </pre>
              </div>
            )}

            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === option;
                const isCorrect = option === question.correctAnswer;
                const isWrong = showFeedback && isSelected && !isCorrect;
                const shouldShowCorrect = showFeedback && isCorrect;

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(option)}
                    disabled={showFeedback}
                    className={`w-full p-4 rounded-xl border-2 text-right transition-all duration-200 ${
                      isSelected && !showFeedback
                        ? 'border-blue-500 bg-blue-50 text-blue-900'
                        : shouldShowCorrect
                        ? 'border-green-500 bg-green-50 text-green-900'
                        : isWrong
                        ? 'border-red-500 bg-red-50 text-red-900'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span>{option}</span>
                      {showFeedback && shouldShowCorrect && (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      )}
                      {showFeedback && isWrong && (
                        <XCircle className="h-5 w-5 text-red-500" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {showFeedback && question.explanation && (
              <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
                <h4 className="font-semibold text-blue-900 mb-2">شرح:</h4>
                <p className="text-blue-800 text-sm leading-relaxed">{question.explanation}</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={goToPrevious}
            disabled={currentQuestion === 0}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
              currentQuestion === 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <ChevronRight className="h-5 w-5" />
            <span>السابق</span>
          </button>

          {!showFeedback ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={!selectedAnswer}
              className={`px-8 py-3 rounded-xl font-semibold transition-all duration-200 ${
                selectedAnswer
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:from-blue-600 hover:to-indigo-700 shadow-lg'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              تأكيد الإجابة
            </button>
          ) : (
            <div className="px-8 py-3 text-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto"></div>
            </div>
          )}

          <button
            onClick={goToNext}
            disabled={currentQuestion === fundamentalsQuestions.length - 1 || !answers.find(a => a.questionId === currentQuestion)}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
              currentQuestion === fundamentalsQuestions.length - 1 || !answers.find(a => a.questionId === currentQuestion)
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span>التالي</span>
            <ChevronLeft className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
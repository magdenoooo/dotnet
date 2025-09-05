'use client';

import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Code, RotateCcw, Play } from 'lucide-react';
import Link from 'next/link';
import { problemSolvingQuestions } from '@/data/problem-solving-questions';

type ProblemAnswer = {
  problemId: number;
  code: string;
  isCorrect: boolean;
  output?: string;
};

export default function ProblemSolvingTest() {
  const [currentProblem, setCurrentProblem] = useState(0);
  const [answers, setAnswers] = useState<ProblemAnswer[]>([]);
  const [code, setCode] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string>('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  const problem = problemSolvingQuestions[currentProblem];
  const progress = ((currentProblem + 1) / problemSolvingQuestions.length) * 100;

  useEffect(() => {
    // Load saved progress
    const savedAnswers = localStorage.getItem('problem-solving-answers');
    const savedProblem = localStorage.getItem('problem-solving-current');
    
    if (savedAnswers) {
      setAnswers(JSON.parse(savedAnswers));
    }
    if (savedProblem) {
      setCurrentProblem(parseInt(savedProblem));
    }
  }, []);

  useEffect(() => {
    // Save progress
    if (answers.length > 0) {
      localStorage.setItem('problem-solving-answers', JSON.stringify(answers));
    }
    localStorage.setItem('problem-solving-current', currentProblem.toString());
  }, [answers, currentProblem]);

  const checkCode = () => {
    if (!code.trim()) return;
    
    setIsChecking(true);
    setShowFeedback(false);

    // Simple code validation logic
    setTimeout(() => {
      const isCorrect = validateCode(code, problem);
      const newAnswer: ProblemAnswer = {
        problemId: currentProblem,
        code,
        isCorrect
      };

      const updatedAnswers = [...answers];
      const existingAnswerIndex = answers.findIndex(a => a.problemId === currentProblem);
      
      if (existingAnswerIndex >= 0) {
        updatedAnswers[existingAnswerIndex] = newAnswer;
      } else {
        updatedAnswers.push(newAnswer);
      }

      setAnswers(updatedAnswers);
      setFeedback(isCorrect ? 'ممتاز! الحل صحيح' : 'الحل غير صحيح، حاول مرة أخرى');
      setShowFeedback(true);
      setIsChecking(false);

      // Auto advance after 2 seconds if correct and not last problem
      if (isCorrect && currentProblem < problemSolvingQuestions.length - 1) {
        setTimeout(() => {
          setCurrentProblem(currentProblem + 1);
          setCode('');
          setShowFeedback(false);
          setFeedback('');
        }, 2000);
      } else if (currentProblem === problemSolvingQuestions.length - 1) {
        // Check if this was the last problem
        setTimeout(() => {
          completeTest(updatedAnswers);
        }, 2000);
      }
    }, 1500);
  };

  const validateCode = (code: string, problem: any): boolean => {
    const normalizedCode = code.toLowerCase().replace(/\s/g, '');
    
    // Simple validation based on required keywords/patterns
    return problem.validation.every((requirement: string) => 
      normalizedCode.includes(requirement.toLowerCase().replace(/\s/g, ''))
    );
  };

  const completeTest = (finalAnswers: ProblemAnswer[]) => {
    const correctAnswers = finalAnswers.filter(a => a.isCorrect).length;
    const finalScore = Math.round((correctAnswers / problemSolvingQuestions.length) * 100);
    
    setScore(finalScore);
    setIsCompleted(true);
    
    // Clear saved progress
    localStorage.removeItem('problem-solving-answers');
    localStorage.removeItem('problem-solving-current');
  };

  const goToNext = () => {
    if (currentProblem < problemSolvingQuestions.length - 1) {
      setCurrentProblem(currentProblem + 1);
      setCode('');
      setShowFeedback(false);
      setFeedback('');
    }
  };

  const goToPrevious = () => {
    if (currentProblem > 0) {
      setCurrentProblem(currentProblem - 1);
      const prevAnswer = answers.find(a => a.problemId === currentProblem - 1);
      setCode(prevAnswer?.code || '');
      setShowFeedback(false);
      setFeedback('');
    }
  };

  const resetTest = () => {
    setCurrentProblem(0);
    setAnswers([]);
    setCode('');
    setIsCompleted(false);
    setScore(0);
    setFeedback('');
    setShowFeedback(false);
    localStorage.removeItem('problem-solving-answers');
    localStorage.removeItem('problem-solving-current');
  };

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-red-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-8 text-white text-center">
              <CheckCircle className="h-16 w-16 mx-auto mb-4" />
              <h1 className="text-3xl font-bold mb-2">تم إكمال الاختبار!</h1>
              <p className="text-purple-100">مبروك على إتمام اختبار حل المسائل</p>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-600 mb-2">{score}%</div>
                  <p className="text-gray-600">النتيجة النهائية</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-600 mb-2">{answers.filter(a => a.isCorrect).length}</div>
                  <p className="text-gray-600">مسألة صحيحة من {problemSolvingQuestions.length}</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-6 mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">مراجعة الحلول</h3>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {problemSolvingQuestions.map((problem, index) => {
                    const userAnswer = answers.find(a => a.problemId === index);
                    return (
                      <div key={index} className="bg-white rounded-lg border p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 mb-1">
                              المسألة {index + 1}: {problem.title}
                            </h4>
                            <p className="text-sm text-gray-600">{problem.description}</p>
                          </div>
                          <div className="ml-4">
                            {userAnswer?.isCorrect ? (
                              <CheckCircle className="h-6 w-6 text-green-500" />
                            ) : (
                              <XCircle className="h-6 w-6 text-red-500" />
                            )}
                          </div>
                        </div>
                        
                        {userAnswer?.code && (
                          <div className="bg-gray-900 rounded-lg p-3">
                            <p className="text-xs text-gray-400 mb-2">حلك:</p>
                            <pre className="text-green-400 text-sm overflow-x-auto">
                              <code>{userAnswer.code}</code>
                            </pre>
                          </div>
                        )}

                        {!userAnswer?.isCorrect && (
                          <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                            <p className="text-xs text-blue-900 mb-2">الحل النموذجي:</p>
                            <pre className="text-blue-800 text-sm overflow-x-auto">
                              <code>{problem.sampleSolution}</code>
                            </pre>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={resetTest}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-600 text-white py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-700 transition-all duration-200 flex items-center justify-center space-x-2"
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
                  href="/fundamentals-test"
                  className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <span>اختبار الأساسيات</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-red-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">اختبار حل المسائل</h1>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Code className="h-4 w-4" />
              <span>المسألة {currentProblem + 1} من {problemSolvingQuestions.length}</span>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
            <div 
              className="bg-gradient-to-r from-purple-500 to-pink-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600 text-center">{progress.toFixed(0)}% مكتمل</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Problem Description */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{problem.title}</h2>
              <p className="text-gray-600 leading-relaxed mb-4">{problem.description}</p>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">المطلوب:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                  {problem.requirements.map((req, index) => (
                    <li key={index}>{req}</li>
                  ))}
                </ul>
              </div>

              {problem.examples && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">مثال:</h4>
                  <div className="bg-gray-50 rounded-lg p-3">
                    {problem.examples.map((example, index) => (
                      <div key={index} className="mb-2 last:mb-0">
                        <p className="text-sm text-gray-600">المدخل: <code className="bg-gray-200 px-2 py-1 rounded">{example.input}</code></p>
                        <p className="text-sm text-gray-600">المخرج: <code className="bg-gray-200 px-2 py-1 rounded">{example.output}</code></p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {problem.hints && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">تلميحات:</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                    {problem.hints.map((hint, index) => (
                      <li key={index}>{hint}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {showFeedback && (
              <div className={`p-4 rounded-xl ${answers.find(a => a.problemId === currentProblem)?.isCorrect 
                ? 'bg-green-50 border border-green-200' 
                : 'bg-red-50 border border-red-200'
              }`}>
                <div className="flex items-center space-x-2">
                  {answers.find(a => a.problemId === currentProblem)?.isCorrect ? (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-500" />
                  )}
                  <p className={`font-medium ${answers.find(a => a.problemId === currentProblem)?.isCorrect 
                    ? 'text-green-800' 
                    : 'text-red-800'
                  }`}>
                    {feedback}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Code Editor */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">اكتب الكود هنا</h3>
              <p className="text-sm text-gray-600">استخدم C# لكتابة الحل</p>
            </div>

            <div className="mb-4">
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="// اكتب كود C# هنا&#10;using System;&#10;&#10;class Program&#10;{&#10;    static void Main()&#10;    {&#10;        // الكود هنا&#10;    }&#10;}"
                className="w-full h-96 p-4 bg-gray-900 text-green-400 font-mono text-sm rounded-lg border border-gray-300 resize-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                dir="ltr"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={checkCode}
                disabled={!code.trim() || isChecking}
                className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center space-x-2 ${
                  code.trim() && !isChecking
                    ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white hover:from-purple-600 hover:to-pink-700 shadow-lg'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                {isChecking ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  <>
                    <Play className="h-5 w-5" />
                    <span>تحقق من الحل</span>
                  </>
                )}
              </button>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6">
              <button
                onClick={goToPrevious}
                disabled={currentProblem === 0}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  currentProblem === 0
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                السابق
              </button>

              <span className="text-sm text-gray-500">
                {currentProblem + 1} / {problemSolvingQuestions.length}
              </span>

              <button
                onClick={goToNext}
                disabled={currentProblem === problemSolvingQuestions.length - 1}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  currentProblem === problemSolvingQuestions.length - 1
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                التالي
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
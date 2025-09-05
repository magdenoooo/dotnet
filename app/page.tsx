'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BookOpen, Code, Trophy, Clock, Users, Target } from 'lucide-react';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-center">

                <h1 className="text-2xl font-bold text-gray-900">.NET</h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              تعلم البرمجة بـ
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                {' '}.NET
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              اختبارات تفاعلية مصممة خصيصًا للمبتدئين لإتقان أساسيات البرمجة وحل المسائل العملية
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="p-4 bg-blue-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Target className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">35</h3>
              <p className="text-gray-600">سؤال وتمرين عملي</p>
            </div>
            <div className="text-center">
              <div className="p-4 bg-green-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Clock className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">30</h3>
              <p className="text-gray-600">دقيقة متوسط وقت الإكمال</p>
            </div>
            <div className="text-center">
              <div className="p-4 bg-purple-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">مبتدئ</h3>
              <p className="text-gray-600">مستوى صمم للمبتدئين</p>
            </div>
          </div>

          {/* Test Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Fundamentals Test */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-8 text-white">
                <div className="flex items-center space-x-3 mb-4">
                  <BookOpen className="h-8 w-8" />
                  <h3 className="text-2xl font-bold">اختبار الأساسيات</h3>
                </div>
                <p className="text-blue-100 leading-relaxed">
                  30 سؤال شامل يغطي جميع أساسيات البرمجة بـ C# من المتغيرات والدوال إلى البرمجة الكائنية
                </p>
              </div>
              
              <div className="p-8">
                <div className="space-y-4 mb-8">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">عدد الأسئلة</span>
                    <span className="font-semibold text-gray-900">30 سؤال</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">نوع الأسئلة</span>
                    <span className="font-semibold text-gray-900">متعدد الخيارات</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">الوقت المقدر</span>
                    <span className="font-semibold text-gray-900">20-25 دقيقة</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">المستوى</span>
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">مبتدئ</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">المواضيع المشمولة:</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <span className="text-gray-600">• المتغيرات والبيانات</span>
                    <span className="text-gray-600">• الدوال والمعاملات</span>
                    <span className="text-gray-600">• الشروط والحلقات</span>
                    <span className="text-gray-600">• البرمجة الكائنية</span>
                    <span className="text-gray-600">• المصفوفات والقوائم</span>
                    <span className="text-gray-600">• معالجة الأخطاء</span>
                  </div>
                </div>

                <Link 
                  href="/fundamentals-test" 
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
                >
                  <BookOpen className="h-5 w-5" />
                  <span>ابدأ اختبار الأساسيات</span>
                </Link>
              </div>
            </div>

            {/* Problem Solving Test */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105">
              <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-8 text-white">
                <div className="flex items-center space-x-3 mb-4">
                  <Trophy className="h-8 w-8" />
                  <h3 className="text-2xl font-bold">اختبار حل المسائل</h3>
                </div>
                <p className="text-purple-100 leading-relaxed">
                  5 مسائل برمجية عملية لتطبيق ما تعلمته وتطوير مهارات حل المشاكل البرمجية
                </p>
              </div>
              
              <div className="p-8">
                <div className="space-y-4 mb-8">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">عدد المسائل</span>
                    <span className="font-semibold text-gray-900">5 مسائل</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">نوع التمارين</span>
                    <span className="font-semibold text-gray-900">كتابة كود</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">الوقت المقدر</span>
                    <span className="font-semibold text-gray-900">15-20 دقيقة</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">المستوى</span>
                    <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">متوسط</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">المسائل المشمولة:</h4>
                  <div className="space-y-1 text-sm">
                    <span className="text-gray-600">• FizzBuzz Challenge</span>
                    <span className="text-gray-600">• حساب المتوسط والمجموع</span>
                    <span className="text-gray-600">• كشف النصوص المنعكسة</span>
                    <span className="text-gray-600">• آلة حاسبة تفاعلية</span>
                    <span className="text-gray-600">• رسم الأشكال بالنجوم</span>
                  </div>
                </div>

                <Link 
                  href="/problem-solving-test" 
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-purple-600 hover:to-pink-700 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
                >
                  <Trophy className="h-5 w-5" />
                  <span>ابدأ اختبار المسائل</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Tips Section */}
          <div className="mt-16 bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">نصائح للنجاح</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="p-3 bg-blue-100 rounded-full w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">اقرأ بعناية</h4>
                <p className="text-gray-600 text-sm">اقرأ كل سؤال بعناية وتأكد من فهم المطلوب قبل الإجابة</p>
              </div>
              <div className="text-center">
                <div className="p-3 bg-green-100 rounded-full w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-green-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">لا تتعجل</h4>
                <p className="text-gray-600 text-sm">خذ وقتك في التفكير، الهدف هو التعلم وليس السرعة</p>
              </div>
              <div className="text-center">
                <div className="p-3 bg-purple-100 rounded-full w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                  <Target className="h-6 w-6 text-purple-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">تعلم من الأخطاء</h4>
                <p className="text-gray-600 text-sm">راجع الإجابات الخاطئة لتتعلم منها</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
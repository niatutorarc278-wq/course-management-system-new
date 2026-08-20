import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { BuyCourseModal } from './BuyCourseModal';
import {
  ArrowLeft,
  Star,
  Clock,
  Users,
  Award,
  CheckCircle2,
  PlayCircle,
  FileText,
  ShoppingBag,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

export const CourseDetailPage = () => {
  const { id } = useParams();
  const { courses } = useApp();
  const navigate = useNavigate();
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);

  const course = courses.find((c) => c.id === id) || courses[0];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Back Button */}
      <button
        onClick={() => navigate('/courses')}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Catalog
      </button>

      {/* Hero Header Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        {/* Left 2 Cols: Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-bold border border-indigo-500/20">
              {course.category}
            </span>
            {course.badge && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-wider">
                {course.badge}
              </span>
            )}
          </div>

          <div className="space-y-3">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100 tracking-tight">
              {course.title}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {course.subtitle}
            </p>
          </div>

          {/* Stats Bar */}
          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-1.5 text-amber-500 font-bold">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>{course.rating}</span>
              <span className="text-slate-400 font-normal">({course.reviewsCount} reviews)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-400" />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-slate-400" />
              <span>{course.studentsCount} Students</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-indigo-500" />
              <span>Certificate Included</span>
            </div>
          </div>

          {/* Instructor Bio Card */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800">
            <img
              src={course.instructorAvatar}
              alt={course.instructor}
              className="w-12 h-12 rounded-xl object-cover ring-2 ring-indigo-500/30"
            />
            <div>
              <p className="text-xs text-slate-400 font-medium">Created by</p>
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{course.instructor}</h4>
              <p className="text-xs text-slate-500">{course.instructorTitle}</p>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Purchase Card */}
        <div className="flex flex-col justify-between p-6 rounded-2xl bg-slate-900 text-white dark:bg-slate-950 border border-slate-800 shadow-xl space-y-6">
          <div className="relative h-44 rounded-xl overflow-hidden group cursor-pointer">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />
            <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                <PlayCircle className="w-8 h-8 fill-white text-slate-950" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="block text-xs text-slate-400 line-through">
                  ₹{course.originalPrice.toLocaleString()}
                </span>
                <span className="text-3xl font-black text-white">₹{course.price.toLocaleString()}</span>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30">
                Save {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}%
              </span>
            </div>

            {course.enrolled ? (
              <button
                onClick={() => navigate('/courses')}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/25"
              >
                <CheckCircle2 className="w-4 h-4" /> Go to Enrolled Dashboard
              </button>
            ) : (
              <button
                onClick={() => setIsBuyModalOpen(true)}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all"
              >
                <ShoppingBag className="w-4 h-4" /> Buy Course Now
              </button>
            )}

            <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> 30-Day Money Back Guarantee
            </div>
          </div>
        </div>
      </div>

      {/* Course Overview & Curriculum */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Description & Curriculum */}
        <div className="lg:col-span-2 space-y-8">
          {/* Description */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">About This Course</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {course.description}
            </p>
          </div>

          {/* Curriculum */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Course Curriculum</h3>
              <span className="text-xs text-slate-500 font-medium">
                {course.curriculum ? course.curriculum.length : 0} Modules
              </span>
            </div>

            <div className="space-y-4">
              {course.curriculum &&
                course.curriculum.map((section, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 overflow-hidden"
                  >
                    <div className="p-4 bg-slate-100/70 dark:bg-slate-800/80 font-bold text-xs text-slate-900 dark:text-slate-100">
                      {section.section}
                    </div>
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {section.lessons.map((lesson, lIdx) => (
                        <div key={lIdx} className="flex items-center justify-between p-3.5 text-xs text-slate-600 dark:text-slate-400">
                          <div className="flex items-center gap-2.5">
                            <PlayCircle className="w-4 h-4 text-indigo-500 shrink-0" />
                            <span>{lesson}</span>
                          </div>
                          <span className="text-[11px] text-slate-400">12:30</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Right 1 Col: Features List */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">What's Included</h3>
            <ul className="space-y-3">
              {course.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Buy Course Modal */}
      <BuyCourseModal
        isOpen={isBuyModalOpen}
        onClose={() => setIsBuyModalOpen(false)}
        course={course}
      />
    </div>
  );
};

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
  PauseCircle,
  FileText,
  ShoppingBag,
  Sparkles,
  ShieldCheck,
  Check,
  MessageSquare,
  Share2,
  Heart,
  ExternalLink,
  Volume2,
  Maximize2,
  RotateCcw
} from 'lucide-react';

export const CourseDetailPage = () => {
  const { id } = useParams();
  const { courses, showToast } = useApp();
  const navigate = useNavigate();
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('curriculum'); // 'overview' | 'curriculum' | 'instructor' | 'reviews'
  const [completedLessons, setCompletedLessons] = useState(['1-0']); // sectionIndex-lessonIndex
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const course = courses.find((c) => c.id === id) || courses[0];

  const getYouTubeEmbedUrl = (url) => {
    if (!url) return 'https://www.youtube.com/embed/SqcY0GlETPk';
    if (url.includes('embed/')) return url;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : url;
  };

  const embedUrl = getYouTubeEmbedUrl(course.youtubeUrl);

  const toggleLesson = (sectionIdx, lessonIdx) => {
    const key = `${sectionIdx}-${lessonIdx}`;
    if (completedLessons.includes(key)) {
      setCompletedLessons(completedLessons.filter((k) => k !== key));
    } else {
      setCompletedLessons([...completedLessons, key]);
      showToast('Lesson marked as completed! 🎉', 'success');
    }
  };

  const totalLessons = course.curriculum
    ? course.curriculum.reduce((acc, sec) => acc + sec.lessons.length, 0)
    : 0;
  const completedCount = completedLessons.length;
  const progressPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Back Button & Save Quick Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/courses')}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Catalog
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setIsSaved(!isSaved);
              showToast(isSaved ? 'Removed from wishlist' : 'Saved to wishlist!', 'info');
            }}
            className={`p-2 rounded-xl border text-xs font-bold transition-all ${
              isSaved
                ? 'bg-rose-500/10 text-rose-500 border-rose-500/30'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800'
            }`}
            title="Wishlist"
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500' : ''}`} />
          </button>
          <button
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              showToast('Course link copied to clipboard!', 'success');
            }}
            className="p-2 rounded-xl bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Share Course"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Hero Section */}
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
              <span>{course.studentsCount} Enrolled</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-indigo-500" />
              <span>Certificate Included</span>
            </div>
          </div>

          {/* Instructor Card */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800">
            <img
              src={course.instructorAvatar}
              alt={course.instructor}
              className="w-12 h-12 rounded-xl object-cover ring-2 ring-indigo-500/30"
            />
            <div>
              <p className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">Instructor</p>
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{course.instructor}</h4>
              <p className="text-xs text-slate-500">{course.instructorTitle}</p>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Embedded YouTube Player / Checkout Panel */}
        <div className="flex flex-col justify-between p-6 rounded-3xl bg-slate-900 text-white dark:bg-slate-950 border border-slate-800 shadow-xl space-y-6">
          {/* Interactive YouTube Preview Frame / Canvas */}
          <div className="relative h-52 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 group">
            {isPlayingVideo ? (
              <iframe
                src={`${embedUrl}?autoplay=1`}
                title={`${course.title} Preview`}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <>
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover opacity-75 group-hover:opacity-60 transition-opacity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-between p-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-rose-600/90 text-[10px] font-bold tracking-wider uppercase text-white shadow-md">
                      YouTube Preview
                    </span>
                    <a
                      href={course.youtubeUrl || 'https://www.youtube.com'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 rounded bg-slate-900/80 hover:bg-slate-900 text-slate-300 hover:text-white transition-colors"
                      title="Open on YouTube"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <button
                    onClick={() => setIsPlayingVideo(true)}
                    className="self-center w-14 h-14 rounded-full bg-rose-600/90 hover:bg-rose-600 text-white flex items-center justify-center shadow-lg shadow-rose-600/50 hover:scale-110 transition-all"
                  >
                    <PlayCircle className="w-8 h-8 fill-white text-rose-600" />
                  </button>

                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-300">
                    <span>Click to watch preview</span>
                    <span>HD Video</span>
                  </div>
                </div>
              </>
            )}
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
              <div className="space-y-2">
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center">
                  <p className="text-xs font-bold text-emerald-400">You are enrolled in this course</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{progressPercent}% Completed ({completedCount}/{totalLessons} Lessons)</p>
                </div>
                <button
                  onClick={() => setActiveTab('curriculum')}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-lg shadow-emerald-500/25 transition-all"
                >
                  <PlayCircle className="w-4 h-4" /> Continue Learning
                </button>
              </div>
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

      {/* Main Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        {[
          { id: 'curriculum', label: 'Curriculum & Lessons', icon: PlayCircle },
          { id: 'overview', label: 'About & Features', icon: FileText },
          { id: 'instructor', label: 'Instructor Profile', icon: Award },
          { id: 'reviews', label: 'Reviews & Feedback', icon: MessageSquare }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Display */}
      {activeTab === 'curriculum' && (
        <div className="space-y-6">
          {/* Progress Header Card */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Course Syllabus & Progress</h3>
              <p className="text-xs text-slate-500">Track your completed lessons below by checking off topics.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="text-sm font-black text-indigo-600 dark:text-indigo-400">{progressPercent}%</span>
                <span className="block text-[10px] text-slate-400">Completion</span>
              </div>
              <div className="w-24 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Modules Accordion List */}
          <div className="space-y-4">
            {course.curriculum &&
              course.curriculum.map((section, secIdx) => (
                <div
                  key={secIdx}
                  className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm"
                >
                  <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
                    <h4 className="font-bold text-xs text-slate-900 dark:text-slate-100">
                      {section.section}
                    </h4>
                    <span className="text-[11px] font-semibold text-slate-500">
                      {section.lessons.length} Lessons
                    </span>
                  </div>

                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {section.lessons.map((lesson, lIdx) => {
                      const isDone = completedLessons.includes(`${secIdx}-${lIdx}`);
                      return (
                        <div
                          key={lIdx}
                          onClick={() => toggleLesson(secIdx, lIdx)}
                          className="flex items-center justify-between p-4 text-xs hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                                isDone
                                  ? 'bg-emerald-500 border-emerald-500 text-white'
                                  : 'border-slate-300 dark:border-slate-700 text-transparent'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5" />
                            </div>
                            <span className={`font-semibold ${isDone ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-200'}`}>
                              {lesson}
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-[11px] text-slate-400">12:30</span>
                            <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold">
                              Preview
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Description</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {course.description}
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Key Features Included</h3>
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
      )}

      {activeTab === 'instructor' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4 max-w-2xl">
          <div className="flex items-center gap-4">
            <img
              src={course.instructorAvatar}
              alt={course.instructor}
              className="w-16 h-16 rounded-2xl object-cover ring-4 ring-indigo-500/20"
            />
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{course.instructor}</h3>
              <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">{course.instructorTitle}</p>
            </div>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Senior Engineering Lead & Architect with 12+ years of industry experience building highly resilient software systems. Taught over 50,000+ engineers worldwide.
          </p>
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-6 max-w-3xl">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Student Reviews ({course.reviewsCount})</h3>
            <div className="flex items-center gap-1 text-amber-500 text-sm font-black">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>{course.rating} / 5.0</span>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { name: 'Alex Johnson', date: '2 days ago', comment: 'Fantastic course! The step-by-step projects made complex concepts so easy to digest.', rating: 5 },
              { name: 'Priya Sharma', date: '1 week ago', comment: 'Clear explanations and excellent practical exercises. Highly recommend to anyone!', rating: 5 }
            ].map((rev, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100">{rev.name}</span>
                  <span className="text-[10px] text-slate-400">{rev.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{rev.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Buy Modal */}
      <BuyCourseModal
        isOpen={isBuyModalOpen}
        onClose={() => setIsBuyModalOpen(false)}
        course={course}
      />
    </div>
  );
};

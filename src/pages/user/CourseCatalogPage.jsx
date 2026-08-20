import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { BuyCourseModal } from './BuyCourseModal';
import { StatCard } from '../../components/common/StatCard';
import {
  BookOpen,
  Star,
  Users,
  Clock,
  CheckCircle,
  ShoppingBag,
  Sparkles,
  Search,
  Filter,
  ArrowRight
} from 'lucide-react';

export const CourseCatalogPage = () => {
  const { courses, currentUser } = useApp();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourseForBuy, setSelectedCourseForBuy] = useState(null);

  const categories = ['All', 'Development', 'Design', 'AI & Data', 'DevOps'];

  const filteredCourses = courses.filter((course) => {
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const enrolledCount = courses.filter((c) => c.enrolled).length;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Banner & Stats Overview */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-800 p-6 sm:p-10 text-white shadow-xl shadow-indigo-600/15">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-bold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Welcome back, {currentUser.name}
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            Level Up Your Skills With World-Class Online Courses
          </h1>
          <p className="text-xs sm:text-sm text-indigo-100/90 leading-relaxed">
            Explore industry-crafted curriculums taught by veteran practitioners. Build real-world projects and advance your engineering career.
          </p>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Available Courses" value={courses.length} icon={BookOpen} color="indigo" />
        <StatCard title="My Enrolled Courses" value={enrolledCount} change="+1 this month" icon={CheckCircle} color="emerald" />
        <StatCard title="Active Promo Coupons" value="4 Active" icon={Sparkles} color="purple" />
        <StatCard title="Referral Balance" value="₹12,500.00" icon={ShoppingBag} color="amber" />
      </div>

      {/* Search & Filter Control Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[240px]">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search catalog..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl text-xs bg-slate-100 dark:bg-slate-800/80 border border-transparent focus:border-indigo-500 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none transition-all"
          />
        </div>
      </div>

      {/* Course Cards Grid */}
      {filteredCourses.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-8 space-y-3">
          <BookOpen className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">No courses match your query</h3>
          <p className="text-xs text-slate-500">Try adjusting your category filter or search keywords.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="group flex flex-col bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl hover:border-indigo-500/30 transition-all glow-card"
            >
              {/* Thumbnail Header */}
              <div className="relative h-48 overflow-hidden bg-slate-950">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                
                {/* Category Badge */}
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-[11px] font-bold text-indigo-400 border border-slate-700/50">
                  {course.category}
                </span>

                {/* Status / Badge Tag */}
                {course.badge && (
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-wider shadow-md">
                    {course.badge}
                  </span>
                )}

                {/* Rating Overlay */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{course.rating}</span>
                  <span className="text-slate-300 font-normal text-[11px]">({course.reviewsCount})</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex-1 p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3
                    onClick={() => navigate(`/courses/${course.id}`)}
                    className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 cursor-pointer transition-colors line-clamp-2"
                  >
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {course.subtitle}
                  </p>
                </div>

                {/* Meta details */}
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    <span>{course.studentsCount} Students</span>
                  </div>
                </div>

                {/* Price & Action Button */}
                <div className="flex items-center justify-between pt-2">
                  <div>
                    <span className="block text-xs text-slate-400 line-through">
                      ₹{course.originalPrice.toLocaleString()}
                    </span>
                    <span className="text-lg font-black text-slate-900 dark:text-slate-100">
                      ₹{course.price.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate(`/courses/${course.id}`)}
                      className="px-3 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      Details
                    </button>

                    {course.enrolled ? (
                      <button
                        onClick={() => navigate('/courses')}
                        className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold border border-emerald-500/30"
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>Enrolled</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => setSelectedCourseForBuy(course)}
                        className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-600/20 transition-all"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Buy Course</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Checkout Modal */}
      <BuyCourseModal
        isOpen={!!selectedCourseForBuy}
        onClose={() => setSelectedCourseForBuy(null)}
        course={selectedCourseForBuy}
      />
    </div>
  );
};

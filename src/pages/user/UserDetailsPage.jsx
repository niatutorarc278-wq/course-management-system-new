import React from 'react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { StatCard } from '../../components/common/StatCard';
import {
  UserCheck,
  BookOpen,
  Award,
  Clock,
  CheckCircle2,
  PlayCircle,
  TrendingUp,
  Mail,
  Phone,
  Calendar
} from 'lucide-react';

export const UserDetailsPage = () => {
  const { currentUser, courses } = useApp();
  const navigate = useNavigate();

  const enrolledCourses = courses.filter((c) => c.enrolled);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header User Profile Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-20 h-20 rounded-2xl object-cover ring-4 ring-indigo-500/20 shadow-md"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">{currentUser.name}</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase">
                {currentUser.role}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" /> {currentUser.email}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" /> Member since {currentUser.joinedDate}
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate('/profile')}
          className="self-start md:self-center px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold transition-colors"
        >
          Edit Profile
        </button>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Enrolled Courses" value={enrolledCourses.length} icon={BookOpen} color="indigo" />
        <StatCard title="Learning Hours" value="48 Hours" change="+12h this month" icon={Clock} color="purple" />
        <StatCard title="Certificates Earned" value="1 Certificate" icon={Award} color="emerald" />
      </div>

      {/* Enrolled Courses Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">My Enrolled Courses</h2>
          <span className="text-xs text-slate-500">{enrolledCourses.length} Active Courses</span>
        </div>

        {enrolledCourses.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-8 space-y-3">
            <BookOpen className="w-10 h-10 text-slate-400 mx-auto" />
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">No courses enrolled yet</h3>
            <p className="text-xs text-slate-500">Explore the catalog and start your learning journey!</p>
            <button
              onClick={() => navigate('/courses')}
              className="mt-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
            >
              Browse Catalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {enrolledCourses.map((course) => (
              <div
                key={course.id}
                className="flex flex-col sm:flex-row gap-4 p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all glow-card"
              >
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full sm:w-36 h-28 rounded-2xl object-cover shrink-0"
                />

                <div className="flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                      {course.category}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 line-clamp-1 mt-0.5">
                      {course.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                      Instructor: {course.instructor}
                    </p>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                      <span>Course Progress</span>
                      <span className="text-indigo-600 dark:text-indigo-400">{course.progress}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-500"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => navigate(`/courses/${course.id}`)}
                    className="flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 text-xs font-bold transition-colors"
                  >
                    <PlayCircle className="w-3.5 h-3.5 text-indigo-500" /> Continue Learning
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Activity Log */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Recent Learning Timeline</h3>
        <div className="space-y-3 divide-y divide-slate-100 dark:divide-slate-800">
          <div className="pt-3 flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-500">
                <PlayCircle className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-slate-100">Completed Lesson "React 19 Hooks & Context"</p>
                <p className="text-slate-500 text-[11px]">Full-Stack Web Development Bootcamp 2026</p>
              </div>
            </div>
            <span className="text-slate-400 text-[11px]">2 hours ago</span>
          </div>

          <div className="pt-3 flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-slate-100">Passed Quiz "UI Design Token Variables"</p>
                <p className="text-slate-500 text-[11px]">Score: 100% (Passed)</p>
              </div>
            </div>
            <span className="text-slate-400 text-[11px]">Yesterday</span>
          </div>
        </div>
      </div>
    </div>
  );
};

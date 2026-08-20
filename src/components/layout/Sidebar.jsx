import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  BookOpen,
  Ticket,
  Share2,
  UserCheck,
  Settings,
  CreditCard,
  User,
  KeyRound,
  LogOut,
  Shield,
  Layers,
  Users,
  DollarSign,
  LayoutDashboard,
  X
} from 'lucide-react';

export const Sidebar = ({ isOpen, onClose }) => {
  const { activePanel, switchPanel } = useApp();
  const location = useLocation();

   const adminMenuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Courses', path: '/admin/courses', icon: Layers },
    { name: 'Coupons', path: '/admin/coupons', icon: Ticket },
    { name: 'User Details', path: '/admin/users', icon: Users },
    { name: 'Payment Details', path: '/admin/payments', icon: DollarSign }
  ];

  const userMenuItems = [
    // { name: 'Course', path: '/courses', icon: BookOpen },
    // { name: 'Coupon', path: '/coupons', icon: Ticket },
    // { name: 'Refer & Earn', path: '/refer-earn', icon: Share2 },
    // { name: 'Payment Details', path: '/payment-details', icon: CreditCard },
    // { name: 'Profile', path: '/profile', icon: User },
    // { name: 'Change Password', path: '/change-password', icon: KeyRound },
    // { name: 'Logout', path: '/logout', icon: LogOut, isDanger: true }
  ];

 

  const currentItems = activePanel === 'user' ? userMenuItems : adminMenuItems;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800 flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full py-4 px-3 overflow-y-auto">
          {/* Top Panel Header Indicator */}
          <div className="flex items-center justify-between px-3 py-2 mb-4 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <div
                className={`w-2.5 h-2.5 rounded-full ${
                  activePanel === 'admin' ? 'bg-purple-500 animate-pulse' : 'bg-emerald-500'
                }`}
              />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                {activePanel === 'admin' ? 'Admin Panel' : 'User Panel'}
              </span>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-1.5 flex-1">
            <p className="px-3 text-[10px] font-bold tracking-widest text-slate-400 dark:text-slate-500 uppercase mb-2">
              Navigation Menu
            </p>
            {currentItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path || (item.path === '/courses' && location.pathname.startsWith('/courses'));

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive: linkActive }) => {
                    const active = linkActive || isActive;
                    if (item.isDanger) {
                      return `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                        active
                          ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/25'
                          : 'text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40'
                      }`;
                    }
                    return `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      active
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25 dark:bg-indigo-500'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                    }`;
                  }}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.name}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Quick Panel Switcher Footer Card */}
          <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="p-3.5 rounded-2xl bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-slate-100 dark:to-slate-800 border border-indigo-500/20 text-center">
              <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                {activePanel === 'admin' ? 'Managing Platform' : 'Learning Mode'}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Switch perspective anytime
              </p>
              <button
                onClick={() => switchPanel(activePanel === 'admin' ? 'user' : 'admin')}
                className="mt-3 w-full py-1.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md transition-colors"
              >
                Switch to {activePanel === 'admin' ? 'User Panel' : 'Admin Panel'}
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

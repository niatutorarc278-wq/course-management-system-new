import React, { createContext, useContext, useState } from 'react';
import { initialCourses, initialCoupons, initialUsers, initialPayments, initialReferralData, initialNotifications } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [activePanel, setActivePanel] = useState('admin'); // 'user' | 'admin'
  const [courses, setCourses] = useState(initialCourses);
  const [coupons, setCoupons] = useState(initialCoupons);
  const [users, setUsers] = useState(initialUsers);
  const [payments, setPayments] = useState(initialPayments);
  const [referralData, setReferralData] = useState(initialReferralData);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [currentUser, setCurrentUser] = useState(initialUsers[0]);
  const [toast, setToast] = useState(null); // { message, type: 'success' | 'error' | 'info' }

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const switchPanel = (panel) => {
    setActivePanel(panel);
    showToast(`Switched to ${panel === 'admin' ? 'Admin Panel' : 'User Panel'} view`, 'info');
  };

  // Notification Handlers
  const addNotification = ({ title, message, category = 'actions', type = 'info', target = 'all', link = null, actionLabel = null }) => {
    const newNotif = {
      id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      title,
      message,
      category, // 'actions' | 'information' | 'announcements'
      type, // 'success' | 'info' | 'warning' | 'promotion'
      target, // 'user' | 'admin' | 'all'
      time: 'Just now',
      read: false,
      timestamp: Date.now(),
      link,
      actionLabel
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const markAsRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('All notifications marked as read', 'info');
  };

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    showToast('All notifications cleared', 'info');
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Course Chapter Progression State
  const [completedChapters, setCompletedChapters] = useState({
    'course-1': ['c1-u1-ch1', 'c1-u1-ch2'],
    'course-2': ['c2-u1-ch1']
  });

  const completeChapter = (courseId, chapterId) => {
    setCompletedChapters((prev) => {
      const current = prev[courseId] || [];
      if (current.includes(chapterId)) return prev;
      const updated = [...current, chapterId];

      const targetCourse = courses.find((c) => c.id === courseId);
      if (targetCourse && targetCourse.units) {
        const totalChapters = targetCourse.units.reduce(
          (acc, unit) => acc + (unit.chapters ? unit.chapters.length : 0),
          0
        );
        if (totalChapters > 0) {
          const calcProgress = Math.min(100, Math.round((updated.length / totalChapters) * 100));
          setCourses((prevCourses) =>
            prevCourses.map((c) => (c.id === courseId ? { ...c, progress: calcProgress } : c))
          );
        }
      }

      showToast('🎉 Chapter completed! Next chapter unlocked.', 'success');
      return { ...prev, [courseId]: updated };
    });
  };

  const isChapterUnlocked = (course, chapterId) => {
    if (!course || !course.units) return true;
    const allChapters = course.units.flatMap((u) => u.chapters || []);
    const index = allChapters.findIndex((ch) => ch.id === chapterId);
    if (index <= 0) return true; // First chapter is always unlocked
    const courseCompletedList = completedChapters[course.id] || [];
    const isDone = courseCompletedList.includes(chapterId);
    const prevDone = courseCompletedList.includes(allChapters[index - 1].id);
    return isDone || prevDone;
  };

  // User Actions
  const buyCourse = (courseId, couponCode = '', paymentMethod = 'Credit Card') => {
    const course = courses.find((c) => c.id === courseId);
    if (!course) return false;

    let finalPrice = course.price;
    let appliedCoupon = null;

    if (couponCode.trim()) {
      appliedCoupon = coupons.find(
        (c) => c.code.toLowerCase() === couponCode.trim().toLowerCase() && c.status === 'Active'
      );
      if (appliedCoupon) {
        if (appliedCoupon.discountType === 'percentage') {
          finalPrice = Math.max(0, course.price * (1 - appliedCoupon.discountValue / 100));
        } else {
          finalPrice = Math.max(0, course.price - appliedCoupon.discountValue);
        }
        // Increment coupon usage
        setCoupons((prev) =>
          prev.map((c) => (c.id === appliedCoupon.id ? { ...c, usageCount: c.usageCount + 1 } : c))
        );
      }
    }

    // Mark course enrolled
    setCourses((prev) => prev.map((c) => (c.id === courseId ? { ...c, enrolled: true, progress: 0 } : c)));

    // Create payment transaction
    const newTxn = {
      id: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
      user: currentUser.name,
      userEmail: currentUser.email,
      courseTitle: course.title,
      amount: parseFloat(finalPrice.toFixed(2)),
      originalPrice: course.price,
      couponCode: appliedCoupon ? appliedCoupon.code : 'None',
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      paymentMethod: paymentMethod,
      status: 'Completed'
    };

    setPayments((prev) => [newTxn, ...prev]);

    // Increment user enrolled count
    setCurrentUser((prev) => ({ ...prev, enrolledCount: prev.enrolledCount + 1 }));
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, enrolledCount: u.enrolledCount + 1 } : u))
    );

    showToast(`Successfully enrolled in ${course.title}!`, 'success');

    // Trigger USER Notification
    addNotification({
      title: 'Course Enrollment Confirmed',
      message: `You successfully enrolled in "${course.title}". Payment of ₹${finalPrice.toFixed(2)} processed.`,
      category: 'actions',
      type: 'success',
      target: 'user',
      link: `/courses/${courseId}`,
      actionLabel: 'Go to Course'
    });

    // Trigger ADMIN Notification
    addNotification({
      title: 'New Student Purchase Completed',
      message: `${currentUser.name} purchased "${course.title}" for ₹${finalPrice.toFixed(2)} (${newTxn.id}).`,
      category: 'actions',
      type: 'success',
      target: 'admin',
      link: '/admin/payments',
      actionLabel: 'View Payments'
    });

    return newTxn;
  };

  const updateProfile = (updatedData) => {
    setCurrentUser((prev) => ({ ...prev, ...updatedData }));
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? { ...u, ...updatedData } : u)));
    showToast('Profile updated successfully!', 'success');

    addNotification({
      title: 'Profile Updated',
      message: 'Your personal profile details were saved successfully.',
      category: 'actions',
      type: 'info',
      target: 'user',
      link: '/profile',
      actionLabel: 'View Profile'
    });
  };

  const changePassword = (currentPass, newPass) => {
    if (!currentPass || !newPass) {
      showToast('Please fill out all password fields', 'error');
      return false;
    }
    showToast('Password changed successfully!', 'success');

    addNotification({
      title: 'Security Alert: Password Changed',
      message: 'Your account password has been updated.',
      category: 'actions',
      type: 'warning',
      target: 'user',
      link: '/profile'
    });

    return true;
  };

  // Admin Actions
  const formatYouTubeEmbedUrl = (url) => {
    if (!url) return 'https://www.youtube.com/embed/SqcY0GlETPk';
    if (url.includes('embed/')) return url;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? `https://www.youtube.com/embed/${match[2]}` : url;
  };

  const addCourse = (newCourseData) => {
    const newCourse = {
      id: `course-${Date.now()}`,
      rating: 5.0,
      reviewsCount: 0,
      studentsCount: 0,
      enrolled: false,
      progress: 0,
      status: 'Published',
      youtubeUrl: formatYouTubeEmbedUrl(newCourseData.youtubeUrl),
      curriculum: [
        { section: '1. Course Introduction', lessons: ['Welcome & Overview', 'Environment Setup'] }
      ],
      features: [
        'Lifetime access to content',
        'Downloadable resources',
        'Completion certificate'
      ],
      ...newCourseData,
      price: parseFloat(newCourseData.price),
      originalPrice: parseFloat(newCourseData.originalPrice || newCourseData.price)
    };
    setCourses((prev) => [newCourse, ...prev]);
    showToast(`New course "${newCourse.title}" created successfully!`, 'success');

    // Trigger USER announcement
    addNotification({
      title: '🎉 New Course Published',
      message: `Course "${newCourse.title}" is live and open for enrollment.`,
      category: 'announcements',
      type: 'promotion',
      target: 'user',
      link: `/courses/${newCourse.id}`,
      actionLabel: 'View Course'
    });

    // Trigger ADMIN action notification
    addNotification({
      title: 'New Course Added to Catalog',
      message: `"${newCourse.title}" was published to platform catalog.`,
      category: 'actions',
      type: 'info',
      target: 'admin',
      link: '/admin/courses',
      actionLabel: 'Manage Courses'
    });
  };

  const updateCourse = (courseId, updatedData) => {
    const formattedData = { ...updatedData };
    if (updatedData.youtubeUrl) {
      formattedData.youtubeUrl = formatYouTubeEmbedUrl(updatedData.youtubeUrl);
    }
    setCourses((prev) => prev.map((c) => (c.id === courseId ? { ...c, ...formattedData } : c)));
    showToast(`Course updated successfully!`, 'success');

    addNotification({
      title: 'Course Catalog Updated',
      message: `Course details for "${updatedData.title || 'Course'}" were saved.`,
      category: 'information',
      type: 'info',
      target: 'admin',
      link: '/admin/courses'
    });
  };

  const deleteCourse = (courseId) => {
    setCourses((prev) => prev.filter((c) => c.id !== courseId));
    showToast(`Course deleted!`, 'info');
  };

  const createCoupon = (newCouponData) => {
    const newCoupon = {
      id: `cup-${Date.now()}`,
      usageCount: 0,
      status: 'Active',
      ...newCouponData,
      discountValue: parseFloat(newCouponData.discountValue),
      minSpend: parseFloat(newCouponData.minSpend || 0),
      usageLimit: parseInt(newCouponData.usageLimit || 500)
    };
    setCoupons((prev) => [newCoupon, ...prev]);
    showToast(`Coupon "${newCoupon.code}" created successfully!`, 'success');

    // USER announcement
    addNotification({
      title: '🎟️ New Coupon Campaign Launched',
      message: `Discount code "${newCoupon.code}" is active and ready to use!`,
      category: 'announcements',
      type: 'promotion',
      target: 'user',
      link: '/coupons',
      actionLabel: 'Claim Deal'
    });

    // ADMIN action
    addNotification({
      title: 'New Coupon Published',
      message: `Voucher code "${newCoupon.code}" is live.`,
      category: 'actions',
      type: 'info',
      target: 'admin',
      link: '/admin/coupons'
    });
  };

  const deleteCoupon = (couponId) => {
    setCoupons((prev) => prev.filter((c) => c.id !== couponId));
    showToast(`Coupon deleted!`, 'info');
  };

  const toggleCouponStatus = (couponId) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === couponId ? { ...c, status: c.status === 'Active' ? 'Expired' : 'Active' } : c))
    );
    showToast(`Coupon status toggled`, 'info');
  };

  const toggleUserStatus = (userId) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status: u.status === 'Active' ? 'Blocked' : 'Active' } : u))
    );
    showToast(`User status updated`, 'info');

    addNotification({
      title: 'User Account Status Modified',
      message: `User account status was updated in Admin console.`,
      category: 'actions',
      type: 'warning',
      target: 'admin',
      link: '/admin/users'
    });
  };

  const changeUserRole = (userId, newRole) => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u)));
    showToast(`User role changed to ${newRole}`, 'info');
  };

  const updateTransactionStatus = (txnId, newStatus) => {
    setPayments((prev) => prev.map((p) => (p.id === txnId ? { ...p, status: newStatus } : p)));
    showToast(`Transaction ${txnId} status updated to ${newStatus}`, 'info');

    addNotification({
      title: 'Payment Transaction Status',
      message: `Transaction ${txnId} updated to ${newStatus}.`,
      category: 'information',
      type: 'info',
      target: 'admin',
      link: '/admin/payments'
    });
  };

  const logout = () => {
    showToast('You have been logged out.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        activePanel,
        switchPanel,
        courses,
        coupons,
        users,
        payments,
        referralData,
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        clearAllNotifications,
        currentUser,
        toast,
        showToast,
        buyCourse,
        updateProfile,
        changePassword,
        addCourse,
        updateCourse,
        deleteCourse,
        createCoupon,
        deleteCoupon,
        toggleCouponStatus,
        toggleUserStatus,
        changeUserRole,
        updateTransactionStatus,
        completedChapters,
        completeChapter,
        isChapterUnlocked,
        logout
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};


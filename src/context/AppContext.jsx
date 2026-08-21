import React, { createContext, useContext, useState } from 'react';
import { initialCourses, initialCoupons, initialUsers, initialPayments, initialReferralData } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
 const [activePanel, setActivePanel] = useState('admin'); // 'user' | 'admin'
  const [courses, setCourses] = useState(initialCourses);
  const [coupons, setCoupons] = useState(initialCoupons);
  const [users, setUsers] = useState(initialUsers);
  const [payments, setPayments] = useState(initialPayments);
  const [referralData, setReferralData] = useState(initialReferralData);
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

  // User Actions
  const buyCourse = (courseId, couponCode = '', paymentMethod = 'Credit Card') => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return false;

    let finalPrice = course.price;
    let appliedCoupon = null;

    if (couponCode.trim()) {
      appliedCoupon = coupons.find(c => c.code.toLowerCase() === couponCode.trim().toLowerCase() && c.status === 'Active');
      if (appliedCoupon) {
        if (appliedCoupon.discountType === 'percentage') {
          finalPrice = Math.max(0, course.price * (1 - appliedCoupon.discountValue / 100));
        } else {
          finalPrice = Math.max(0, course.price - appliedCoupon.discountValue);
        }
        // Increment coupon usage
        setCoupons(prev => prev.map(c => c.id === appliedCoupon.id ? { ...c, usageCount: c.usageCount + 1 } : c));
      }
    }

    // Mark course enrolled
    setCourses(prev => prev.map(c => c.id === courseId ? { ...c, enrolled: true, progress: 0 } : c));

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

    setPayments(prev => [newTxn, ...prev]);

    // Increment user enrolled count
    setCurrentUser(prev => ({ ...prev, enrolledCount: prev.enrolledCount + 1 }));
    setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, enrolledCount: u.enrolledCount + 1 } : u));

    showToast(`Successfully enrolled in ${course.title}!`, 'success');
    return newTxn;
  };

  const updateProfile = (updatedData) => {
    setCurrentUser(prev => ({ ...prev, ...updatedData }));
    setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, ...updatedData } : u));
    showToast('Profile updated successfully!', 'success');
  };

  const changePassword = (currentPass, newPass) => {
    if (!currentPass || !newPass) {
      showToast('Please fill out all password fields', 'error');
      return false;
    }
    showToast('Password changed successfully!', 'success');
    return true;
  };

  // Admin Actions
  const formatYouTubeEmbedUrl = (url) => {
    if (!url) return 'https://www.youtube.com/embed/SqcY0GlETPk';
    if (url.includes('embed/')) return url;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : url;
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
    setCourses(prev => [newCourse, ...prev]);
    showToast(`New course "${newCourse.title}" created successfully!`, 'success');
  };

  const updateCourse = (courseId, updatedData) => {
    const formattedData = { ...updatedData };
    if (updatedData.youtubeUrl) {
      formattedData.youtubeUrl = formatYouTubeEmbedUrl(updatedData.youtubeUrl);
    }
    setCourses(prev => prev.map(c => c.id === courseId ? { ...c, ...formattedData } : c));
    showToast(`Course updated successfully!`, 'success');
  };

  const deleteCourse = (courseId) => {
    setCourses(prev => prev.filter(c => c.id !== courseId));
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
    setCoupons(prev => [newCoupon, ...prev]);
    showToast(`Coupon "${newCoupon.code}" created successfully!`, 'success');
  };

  const deleteCoupon = (couponId) => {
    setCoupons(prev => prev.filter(c => c.id !== couponId));
    showToast(`Coupon deleted!`, 'info');
  };

  const toggleCouponStatus = (couponId) => {
    setCoupons(prev => prev.map(c => c.id === couponId ? { ...c, status: c.status === 'Active' ? 'Expired' : 'Active' } : c));
    showToast(`Coupon status toggled`, 'info');
  };

  const toggleUserStatus = (userId) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: u.status === 'Active' ? 'Blocked' : 'Active' } : u));
    showToast(`User status updated`, 'info');
  };

  const changeUserRole = (userId, newRole) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
    showToast(`User role changed to ${newRole}`, 'info');
  };

  const updateTransactionStatus = (txnId, newStatus) => {
    setPayments(prev => prev.map(p => p.id === txnId ? { ...p, status: newStatus } : p));
    showToast(`Transaction ${txnId} status updated to ${newStatus}`, 'info');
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

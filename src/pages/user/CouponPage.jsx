import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../../components/common/StatCard';
import { Ticket, Copy, Check, Sparkles, Clock, Percent, DollarSign } from 'lucide-react';

export const CouponPage = () => {
  const { coupons, showToast } = useApp();
  const [copiedCode, setCopiedCode] = useState(null);
  const [filter, setFilter] = useState('All');

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    showToast(`Coupon code '${code}' copied to clipboard!`, 'success');
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const filteredCoupons = coupons.filter(c => {
    if (filter === 'Active') return c.status === 'Active';
    if (filter === 'Expired') return c.status === 'Expired';
    return true;
  });

  const activeCount = coupons.filter(c => c.status === 'Active').length;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-600 via-indigo-600 to-indigo-800 text-white shadow-xl shadow-purple-600/15">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Promotional Rewards
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Available Discount Coupons</h1>
          <p className="text-xs sm:text-sm text-purple-100/90 max-w-xl">
            Save big on your next course enrollment. Copy any active code below and enter it at checkout.
          </p>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Total Platform Vouchers" value={coupons.length} icon={Ticket} color="purple" />
        <StatCard title="Active & Claimable" value={activeCount} icon={Sparkles} color="emerald" />
        <StatCard title="Max Discount Available" value="50% OFF" icon={Percent} color="indigo" />
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {['All', 'Active', 'Expired'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              filter === tab
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/25'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {tab} Coupons
          </button>
        ))}
      </div>

      {/* Coupon Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCoupons.map((coupon) => (
          <div
            key={coupon.id}
            className={`relative flex flex-col justify-between p-6 rounded-3xl border transition-all glow-card ${
              coupon.status === 'Active'
                ? 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm'
                : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 opacity-60'
            }`}
          >
            {/* Top Tag & Discount Header */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${
                    coupon.status === 'Active'
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                      : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
                  }`}
                >
                  {coupon.status}
                </span>

                <div className="flex items-center gap-1 text-[11px] text-slate-400">
                  <Clock className="w-3.5 h-3.5" /> Exp: {coupon.expiryDate}
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                  {coupon.discountType === 'percentage'
                    ? `${coupon.discountValue}% OFF`
                    : `₹${coupon.discountValue.toLocaleString()} OFF`}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {coupon.description}
                </p>
              </div>
            </div>

            {/* Code Box & Copy Action */}
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-dashed border-slate-300 dark:border-slate-700">
                <span className="font-mono text-sm font-extrabold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase">
                  {coupon.code}
                </span>
                <button
                  onClick={() => handleCopyCode(coupon.code)}
                  disabled={coupon.status !== 'Active'}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold transition-all shadow-sm"
                >
                  {copiedCode === coupon.code ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy Code
                    </>
                  )}
                </button>
              </div>

              <p className="text-[11px] text-slate-400 text-center">
                Min Spend: ₹{coupon.minSpend.toLocaleString()} • Used {coupon.usageCount}/{coupon.usageLimit} times
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

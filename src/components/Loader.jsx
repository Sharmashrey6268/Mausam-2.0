import React from 'react';

const SkeletonBlock = ({ className }) => (
  <div className={`skeleton rounded-xl ${className}`} />
);

const Loader = () => (
  <div className="animate-fadeIn space-y-4">
    {/* Main card skeleton */}
    <div className="glass-card rounded-3xl p-6 md:p-8 space-y-6">
      <div className="flex items-start justify-between">
        <div className="space-y-3 flex-1">
          <SkeletonBlock className="h-3 w-24" />
          <SkeletonBlock className="h-10 w-48" />
          <SkeletonBlock className="h-4 w-32" />
        </div>
        <SkeletonBlock className="w-24 h-24 rounded-full flex-shrink-0" />
      </div>
      <SkeletonBlock className="h-20 w-40" />
      <SkeletonBlock className="h-4 w-56" />
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {[...Array(6)].map((_, i) => (
          <SkeletonBlock key={i} className="h-24 rounded-2xl" />
        ))}
      </div>
    </div>

    {/* Forecast skeleton */}
    <div className="space-y-3">
      <SkeletonBlock className="h-5 w-36" />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {[...Array(5)].map((_, i) => (
          <SkeletonBlock key={i} className="h-44 rounded-2xl" />
        ))}
      </div>
    </div>
  </div>
);

export const InlineLoader = () => (
  <div className="flex items-center justify-center py-20">
    <div className="relative">
      <div className="w-14 h-14 rounded-full border-2 border-lavender-faint" />
      <div className="absolute inset-0 w-14 h-14 rounded-full border-2 border-transparent border-t-lavender-light animate-spin" />
      <div className="absolute inset-2 w-10 h-10 rounded-full border-2 border-transparent border-t-peach animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.7s' }} />
    </div>
  </div>
);

export default Loader;

import React from "react";

export default function ShimmerPost() {
  return (
    <div className="bg-white rounded-xl shadow p-5 mb-4 animate-pulse">
      {/* Header */}
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-gray-300" />
        <div className="flex-1">
          <div className="h-4 bg-gray-300 rounded w-1/3 mb-2" />
          <div className="h-3 bg-gray-200 rounded w-1/4" />
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <div className="h-4 bg-gray-300 rounded w-full" />
        <div className="h-4 bg-gray-300 rounded w-5/6" />
        <div className="h-4 bg-gray-200 rounded w-2/3" />
      </div>

      {/* Footer */}
      <div className="flex justify-between mt-5">
        <div className="h-3 bg-gray-200 rounded w-20" />
        <div className="flex gap-4">
          <div className="h-3 bg-gray-200 rounded w-12" />
          <div className="h-3 bg-gray-200 rounded w-12" />
        </div>
      </div>
    </div>
  );
}

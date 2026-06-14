'use client';

import React from 'react';

export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-3">
      <div className="w-12 h-12 border-4 border-slate-800 border-t-sky-500 rounded-full animate-spin"></div>
      <p className="text-sm font-medium text-slate-400">Loading flight telemetry...</p>
    </div>
  );
}

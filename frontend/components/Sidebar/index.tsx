'use client';

import React from 'react';

export default function Sidebar() {
  return (
    <aside className="w-full md:w-80 bg-slate-900 border-t md:border-t-0 md:border-l border-slate-800 text-white p-4 flex flex-col h-full">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <h2 className="text-lg font-semibold text-slate-100">Flight Details</h2>
        <span className="text-xs bg-slate-800 text-slate-400 px-2 py-1 rounded">No Selection</span>
      </div>
      <div className="flex-1 flex items-center justify-center text-slate-500 text-sm py-8 text-center">
        Select an aircraft from the map to view detailed tracking telemetry.
      </div>
    </aside>
  );
}

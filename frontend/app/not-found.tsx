'use client';

import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-slate-950 text-slate-100 p-6">
      <div className="text-center max-w-md">
        <h1 className="text-6xl font-extrabold text-sky-500 tracking-tight">404</h1>
        <h2 className="text-2xl font-bold mt-4 text-slate-200">Lost in Transit</h2>
        <p className="mt-2 text-slate-400">
          The coordinates or route you requested does not exist in our flight database.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-sky-600 hover:bg-sky-700 transition"
          >
            Return to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

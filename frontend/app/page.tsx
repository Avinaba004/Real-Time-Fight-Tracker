'use client';

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import Navbar from '@/components/Navbar';
import FlightMap from '@/components/Map';
import Sidebar from '@/components/Sidebar';
import { api } from '@/lib/api';
import { HealthResponse } from '@/types/api';

export default function Home() {
  const { data: healthData, status: healthStatus } = useQuery<HealthResponse>({
    queryKey: ['backendHealth'],
    queryFn: async () => {
      const res = await api.get<HealthResponse>('/health');
      return res.data;
    },
    refetchInterval: 5000,
    retry: 2,
  });

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-100 overflow-hidden">
      <Navbar />

      {/* Main Layout Area */}
      <div className="flex-1 flex flex-col md:flex-row min-h-0 relative">
        {/* Map Container */}
        <main className="flex-1 relative min-h-0 md:h-full">
          <FlightMap />

          {/* Backend Status Overlay */}
          <div className="absolute top-4 left-4 z-40 bg-slate-900/90 backdrop-blur border border-slate-800 rounded-lg px-3 py-2 flex items-center space-x-2 text-xs">
            <span className="text-slate-400 font-medium">Backend:</span>
            {healthStatus === 'pending' && (
              <>
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-500 animate-pulse"></span>
                <span className="text-yellow-400">Connecting...</span>
              </>
            )}
            {healthStatus === 'error' && (
              <>
                <span className="h-2.5 w-2.5 rounded-full bg-red-500"></span>
                <span className="text-red-400">Offline</span>
              </>
            )}
            {healthStatus === 'success' && (
              <>
                <span className="h-2.5 w-2.5 rounded-full bg-green-500"></span>
                <span className="text-green-400">Online ({healthData?.status})</span>
              </>
            )}
          </div>
        </main>

        {/* Sidebar Container */}
        <Sidebar />
      </div>
    </div>
  );
}

'use client';

import LocationTracker from './components/LocationTracker';
import LocationHistory from './components/LocationHistory';

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-8">Location Tracking System</h1>
      <div className="max-w-4xl mx-auto">
        <LocationTracker />
        <LocationHistory />
      </div>
    </main>
  );
}
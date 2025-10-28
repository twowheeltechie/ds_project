"use client";

import React from 'react';
import { useLocationTracking } from '../utils/locationService';

const LocationTracker: React.FC = () => {
  const { location, error, isOnline } = useLocationTracking();

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-xl shadow-lg mt-4 border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Location Tracker</h2>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-opacity-10">
          <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-green-500' : 'bg-red-500'} animate-pulse`}></div>
          <span className={`text-sm font-medium ${isOnline ? 'text-green-600' : 'text-red-600'}`}>
            {isOnline ? 'Online' : 'Offline'}
          </span>
        </div>
      </div>
      
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-r">
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {location && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-700 mb-3">Coordinates</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-gray-500">Latitude:</span>
                <span className="font-mono bg-gray-50 px-3 py-1 rounded text-gray-800">
                  {location.latitude.toFixed(6)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-500">Longitude:</span>
                <span className="font-mono bg-gray-50 px-3 py-1 rounded text-gray-800">
                  {location.longitude.toFixed(6)}
                </span>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-700 mb-3">Timestamp</h3>
            <div className="space-y-2">
              <p className="text-2xl font-mono text-gray-800">
                {new Date(location.timestamp).toLocaleTimeString()}
              </p>
              <p className="text-sm text-gray-500">
                {new Date(location.timestamp).toLocaleDateString(undefined, {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          </div>
        </div>
      )}

      {!location && !error && (
        <div className="flex items-center justify-center h-48 bg-gray-50 rounded-lg border border-gray-100">
          <div className="text-center">
            <div className="animate-spin h-8 w-8 border-4 border-gray-200 border-t-blue-500 rounded-full mx-auto mb-4"></div>
            <p className="text-gray-500">Acquiring location...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationTracker;
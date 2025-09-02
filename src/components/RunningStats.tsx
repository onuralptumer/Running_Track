import React from 'react';
import { Clock, MapPin, Zap } from 'lucide-react';
import { RunningStats } from '../types';
import { formatDistance, formatTime, formatPace } from '../utils/geoUtils';

interface RunningStatsProps {
  stats: RunningStats;
  isActive: boolean;
}

export function RunningStatsDisplay({ stats, isActive }: RunningStatsProps) {
  return (
    <div className="absolute top-4 left-4 right-4 z-[1000] sm:top-6 sm:left-6 sm:right-6">
      <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-4">
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
              <MapPin size={16} />
              <span className="text-xs sm:text-sm font-medium">Distance</span>
            </div>
            <div className="text-lg sm:text-2xl font-bold text-gray-900">
              {formatDistance(stats.distance)}
            </div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
              <Clock size={16} />
              <span className="text-xs sm:text-sm font-medium">Time</span>
            </div>
            <div className="text-lg sm:text-2xl font-bold text-gray-900">
              {formatTime(stats.duration)}
            </div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
              <Zap size={16} />
              <span className="text-xs sm:text-sm font-medium">Pace</span>
            </div>
            <div className="text-lg sm:text-2xl font-bold text-gray-900">
              {formatPace(stats.pace)}
            </div>
          </div>
        </div>
        
        {isActive && (
          <div className="mt-3 pt-3 border-t border-gray-200">
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-gray-700">Recording...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
import React from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';
import { RunningSession } from '../types';
import { formatDistance, formatTime } from '../utils/geoUtils';

interface SessionHistoryProps {
  sessions: RunningSession[];
  onSelectSession: (session: RunningSession) => void;
}

export function SessionHistory({ sessions, onSelectSession }: SessionHistoryProps) {
  if (sessions.length === 0) {
    return (
      <div className="absolute top-6 right-6 z-10">
        <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-4 w-80">
          <h3 className="font-semibold text-gray-900 mb-3">Recent Runs</h3>
          <p className="text-gray-500 text-sm">No runs recorded yet. Start your first run!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute top-4 right-4 z-[1000] sm:top-6 sm:right-6">
      <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-4 w-72 sm:w-80 max-h-80 sm:max-h-96 overflow-y-auto">
        <h3 className="font-semibold text-gray-900 mb-3">Recent Runs</h3>
        <div className="space-y-3">
          {sessions.slice(-5).reverse().map((session) => (
            <div
              key={session.id}
              onClick={() => onSelectSession(session)}
              className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-200"
            >
              <div className="flex items-center gap-2 mb-2">
                <Calendar size={14} className="text-gray-500" />
                <span className="text-sm text-gray-600">
                  {new Date(session.startTime).toLocaleDateString()}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="flex items-center gap-1">
                  <MapPin size={12} className="text-blue-600" />
                  <span>{formatDistance(session.distance)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock size={12} className="text-green-600" />
                  <span>{formatTime(session.duration)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
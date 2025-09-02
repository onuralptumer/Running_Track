import React from 'react';
import { Play, Pause, Square } from 'lucide-react';
import { RunningSession } from '../types';

interface TrackingControlsProps {
  currentSession: RunningSession | null;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  locationError: string | null;
}

export function TrackingControls({
  currentSession,
  onStart,
  onPause,
  onResume,
  onStop,
  locationError
}: TrackingControlsProps) {
  const isTracking = currentSession?.isActive && !currentSession?.isPaused;
  const isPaused = currentSession?.isPaused;

  return (
    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-[1000] sm:bottom-6">
      <div className="bg-white rounded-full shadow-lg px-4 py-2 sm:px-6 sm:py-3 flex items-center gap-2 sm:gap-4">
        {!currentSession ? (
          <button
            onClick={onStart}
            disabled={!!locationError}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-full font-medium transition-all duration-200 shadow-md hover:shadow-lg disabled:cursor-not-allowed text-sm sm:text-base"
          >
            <Play size={20} />
            Start Run
          </button>
        ) : (
          <div className="flex items-center gap-2 sm:gap-3">
            {isPaused ? (
              <button
                onClick={onResume}
                className="flex items-center gap-1 sm:gap-2 bg-green-600 hover:bg-green-700 text-white px-3 py-2 sm:px-4 rounded-full font-medium transition-all duration-200 text-sm sm:text-base"
              >
                <Play size={16} className="sm:w-[18px] sm:h-[18px]" />
                Resume
              </button>
            ) : (
              <button
                onClick={onPause}
                className="flex items-center gap-1 sm:gap-2 bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-2 sm:px-4 rounded-full font-medium transition-all duration-200 text-sm sm:text-base"
              >
                <Pause size={16} className="sm:w-[18px] sm:h-[18px]" />
                Pause
              </button>
            )}
            
            <button
              onClick={onStop}
              className="flex items-center gap-1 sm:gap-2 bg-red-600 hover:bg-red-700 text-white px-3 py-2 sm:px-4 rounded-full font-medium transition-all duration-200 text-sm sm:text-base"
            >
              <Square size={16} className="sm:w-[18px] sm:h-[18px]" />
              Stop
            </button>
          </div>
        )}
      </div>
      
      {locationError && (
        <div className="mt-3 bg-red-100 border border-red-400 text-red-700 px-3 py-2 sm:px-4 rounded-lg text-xs sm:text-sm text-center max-w-xs sm:max-w-none">
          {locationError}
        </div>
      )}
    </div>
  );
}
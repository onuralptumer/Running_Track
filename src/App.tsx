import React, { useEffect, useState } from 'react';
import { RunningMap } from './components/RunningMap';
import { TrackingControls } from './components/TrackingControls';
import { RunningStatsDisplay } from './components/RunningStats';
import { SessionHistory } from './components/SessionHistory';
import { useGeolocation } from './hooks/useGeolocation';
import { useRunningTracker } from './hooks/useRunningTracker';
import { Location, RunningSession } from './types';

function App() {
  const { location, error: locationError, startTracking, stopTracking } = useGeolocation({
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 1000,
  });

  const {
    currentSession,
    sessions,
    startSession,
    pauseSession,
    resumeSession,
    stopSession,
    addLocationToRoute,
    getCurrentStats,
  } = useRunningTracker();

  const [selectedSession, setSelectedSession] = useState<RunningSession | null>(null);
  const [mapCenter, setMapCenter] = useState<[number, number]>([51.505, -0.09]);

  // Initialize location tracking
  useEffect(() => {
    startTracking();
    return () => stopTracking();
  }, [startTracking, stopTracking]);

  // Update map center when location is available
  useEffect(() => {
    if (location && !currentSession) {
      setMapCenter([location.lat, location.lng]);
    }
  }, [location, currentSession]);

  // Add location to current session
  useEffect(() => {
    if (location && currentSession && currentSession.isActive && !currentSession.isPaused) {
      addLocationToRoute(location);
    }
  }, [location, currentSession, addLocationToRoute]);

  const handleStartSession = () => {
    setSelectedSession(null);
    startSession();
  };

  const handleStopSession = () => {
    stopSession();
  };

  const handleSelectSession = (session: RunningSession) => {
    if (currentSession) return; // Don't allow selection during active session
    setSelectedSession(session);
    if (session.route.length > 0) {
      const firstLocation = session.route[0];
      setMapCenter([firstLocation.lat, firstLocation.lng]);
    }
  };

  const stats = getCurrentStats();
  const displayRoute = selectedSession ? selectedSession.route : (currentSession?.route || []);
  const displayLocation = currentSession ? location : null;

  return (
    <div className="h-[100dvh] w-full relative overflow-hidden">
      <RunningMap
        center={mapCenter}
        route={displayRoute}
        currentLocation={displayLocation}
        zoom={16}
      />
      
      <RunningStatsDisplay
        stats={stats}
        isActive={currentSession?.isActive && !currentSession?.isPaused || false}
      />
      
      <SessionHistory
        sessions={sessions}
        onSelectSession={handleSelectSession}
      />
      
      <TrackingControls
        currentSession={currentSession}
        onStart={handleStartSession}
        onPause={pauseSession}
        onResume={resumeSession}
        onStop={handleStopSession}
        locationError={locationError}
      />
      
      {selectedSession && (
        <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 z-[1000]">
          <button
            onClick={() => setSelectedSession(null)}
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200"
          >
            Back to Live View
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
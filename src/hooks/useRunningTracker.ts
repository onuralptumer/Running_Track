import { useState, useCallback, useRef, useEffect } from 'react';
import { Location, RunningSession, RunningStats } from '../types';
import { calculateTotalDistance } from '../utils/geoUtils';

export function useRunningTracker() {
  const [currentSession, setCurrentSession] = useState<RunningSession | null>(null);
  const [sessions, setSessions] = useState<RunningSession[]>([]);
  const intervalRef = useRef<number | null>(null);

  const createNewSession = useCallback((): RunningSession => {
    return {
      id: `session-${Date.now()}`,
      startTime: Date.now(),
      route: [],
      distance: 0,
      duration: 0,
      averagePace: 0,
      isActive: true,
      isPaused: false,
    };
  }, []);

  const startSession = useCallback(() => {
    const newSession = createNewSession();
    setCurrentSession(newSession);
    
    // Start duration timer
    intervalRef.current = window.setInterval(() => {
      setCurrentSession(prev => {
        if (!prev || prev.isPaused) return prev;
        
        const now = Date.now();
        const duration = Math.floor((now - prev.startTime) / 1000);
        
        return {
          ...prev,
          duration,
          averagePace: prev.distance > 0 ? duration / (prev.distance / 1000) : 0,
        };
      });
    }, 1000);
  }, [createNewSession]);

  const pauseSession = useCallback(() => {
    setCurrentSession(prev => {
      if (!prev) return prev;
      return { ...prev, isPaused: true };
    });
  }, []);

  const resumeSession = useCallback(() => {
    setCurrentSession(prev => {
      if (!prev) return prev;
      return { ...prev, isPaused: false };
    });
  }, []);

  const stopSession = useCallback(() => {
    setCurrentSession(prev => {
      if (!prev) return prev;
      
      const finalSession = {
        ...prev,
        endTime: Date.now(),
        isActive: false,
        isPaused: false,
      };
      
      setSessions(prevSessions => [...prevSessions, finalSession]);
      return null;
    });
    
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const addLocationToRoute = useCallback((location: Location) => {
    setCurrentSession(prev => {
      if (!prev || prev.isPaused) return prev;
      
      const newRoute = [...prev.route, location];
      const distance = calculateTotalDistance(newRoute);
      
      return {
        ...prev,
        route: newRoute,
        distance,
      };
    });
  }, []);

  const getCurrentStats = useCallback((): RunningStats => {
    if (!currentSession) {
      return {
        distance: 0,
        duration: 0,
        pace: 0,
        averagePace: 0,
      };
    }

    const currentPace = currentSession.duration > 0 && currentSession.distance > 0
      ? currentSession.distance / currentSession.duration
      : 0;

    return {
      distance: currentSession.distance,
      duration: currentSession.duration,
      pace: currentPace,
      averagePace: currentSession.averagePace,
    };
  }, [currentSession]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    currentSession,
    sessions,
    startSession,
    pauseSession,
    resumeSession,
    stopSession,
    addLocationToRoute,
    getCurrentStats,
  };
}
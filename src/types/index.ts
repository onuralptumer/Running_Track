export interface Location {
  lat: number;
  lng: number;
  timestamp: number;
  accuracy?: number;
}

export interface RunningSession {
  id: string;
  startTime: number;
  endTime?: number;
  route: Location[];
  distance: number;
  duration: number;
  averagePace: number;
  isActive: boolean;
  isPaused: boolean;
}

export interface RunningStats {
  distance: number;
  duration: number;
  pace: number;
  averagePace: number;
}
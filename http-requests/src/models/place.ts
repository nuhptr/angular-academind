/**
 * Domain model representing a scenic travel destination in the Place Picker app.
 */
export interface Place {
  id: string;
  title: string;
  region: string;
  description: string;
  emoji: string;
  accentClass: string;
}

/**
 * Standard API payload wrapper returned by places endpoints.
 */
export interface PlacesResponse {
  places: Place[];
}

/**
 * Record of an intercepted HTTP request and its resulting status.
 */
export interface HttpLogEntry {
  id: number;
  method: string;
  url: string;
  status: string;
  timestamp: string;
}

import { create } from 'zustand';
import { Flight } from '../types/flight';

interface FlightState {
  flights: Flight[];
  selectedFlight: Flight | null;
  setFlights: (flights: Flight[]) => void;
  setSelectedFlight: (flight: Flight | null) => void;
}

export const useFlightStore = create<FlightState>((set) => ({
  flights: [],
  selectedFlight: null,
  setFlights: (flights) => set({ flights }),
  setSelectedFlight: (selectedFlight) => set({ selectedFlight }),
}));

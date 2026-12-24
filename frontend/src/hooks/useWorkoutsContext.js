import { useContext } from 'react';
import { WorkoutsContext } from '../context/WorkoutContext';

// Small helper so components can grab the context and fail loudly if they're
// used outside the provider.
export function useWorkoutsContext() {
  const context = useContext(WorkoutsContext);
  if (!context) {
    throw new Error('useWorkoutsContext must be used inside a WorkoutsContextProvider');
  }
  return context;
}

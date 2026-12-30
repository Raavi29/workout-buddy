import { useEffect } from 'react';
import { useWorkoutsContext } from '../hooks/useWorkoutsContext';
import WorkoutDetails from '../components/WorkoutDetails';
import WorkoutForm from '../components/WorkoutForm';

// The only page: the list of workouts on one side, the form on the other.
export default function Home() {
  const { workouts, dispatch } = useWorkoutsContext();

  // Load the list once, when the page opens.
  useEffect(() => {
    async function fetchWorkouts() {
      const res = await fetch('/api/workouts');
      if (res.ok) {
        dispatch({ type: 'SET_WORKOUTS', payload: await res.json() });
      }
    }
    fetchWorkouts();
  }, [dispatch]);

  return (
    <div className="home">
      <div className="workouts">
        {workouts && workouts.map((w) => <WorkoutDetails key={w._id} workout={w} />)}
      </div>
      <WorkoutForm />
    </div>
  );
}

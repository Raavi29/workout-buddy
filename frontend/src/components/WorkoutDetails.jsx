import { useWorkoutsContext } from '../hooks/useWorkoutsContext';

// Turns an ISO date into "about N hours/minutes ago" without any extra library.
function timeAgo(iso) {
  const seconds = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  const units = [
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ];
  for (const [name, size] of units) {
    const n = Math.floor(seconds / size);
    if (n >= 1) return `about ${n} ${name}${n > 1 ? 's' : ''} ago`;
  }
  return 'just now';
}

export default function WorkoutDetails({ workout }) {
  const { dispatch } = useWorkoutsContext();

  async function handleDelete() {
    const res = await fetch(`/api/workouts/${workout._id}`, { method: 'DELETE' });
    if (res.ok) {
      const json = await res.json();
      dispatch({ type: 'DELETE_WORKOUT', payload: json });
    }
  }

  return (
    <div className="workout-details">
      <h4>{workout.title}</h4>
      <p><strong>Load (kg): </strong>{workout.load}</p>
      <p><strong>Reps: </strong>{workout.reps}</p>
      <p>{timeAgo(workout.createdAt)}</p>
      <span className="delete" onClick={handleDelete}>delete</span>
    </div>
  );
}

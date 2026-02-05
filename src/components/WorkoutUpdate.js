import { useState } from "react"
import { useWorkoutContext } from "../hooks/useWorkoutContext"
import { useAuthContext } from "../hooks/useAuthContext"

const WorkoutUpdate = ({ workout, setSelectedWorkout }) => {

  const { dispatch } = useWorkoutContext()
  const { user } = useAuthContext()

  const [title, setTitle] = useState(workout.title)
  const [load, setLoads] = useState(workout.load)
  const [reps, setReps] = useState(workout.reps)
  const [error, setError] = useState(null)
  const [emptyFields, setEmptyFields] = useState([])

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!user) {
      return
    }

    const updatedWorkout = { title, load, reps };

    const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/workouts/` + workout._id, {
      method: 'PATCH',
      body: JSON.stringify(updatedWorkout),
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${user.token}`
      }
    });

    const json = await response.json();

    if (!response.ok) {
      setError(json.error);
      setEmptyFields(json.emptyFields);
    }

    if (response.ok) {
      dispatch({ type: 'UPDATE_WORKOUT', payload: json });
      setSelectedWorkout(null);  // ✅ GO BACK TO NORMAL FORM
    }
  };

  return (
    <form className="create" onSubmit={handleUpdate}>
      <h3>Update Workout</h3>

      <label>Exercise Title:</label>
      <input
        type="text"
        onChange={(e) => setTitle(e.target.value)}
        value={title}
        className={emptyFields.includes('title') ? 'error' : ''}
      />

      <label>Load (in kg):</label>
      <input
        type="number"
        onChange={(e) => setLoads(e.target.value)}
        value={load}
        className={emptyFields.includes('load') ? 'error' : ''}
      />

      <label>Reps:</label>
      <input
        type="number"
        onChange={(e) => setReps(e.target.value)}
        value={reps}
        className={emptyFields.includes('reps') ? 'error' : ''}
      />

      <button>Update workout</button>

      <button 
        type="button" 
        onClick={() => setSelectedWorkout(null)}
        style={{ marginLeft: "10px" }}
      >
        Cancel
      </button>

      {error && <div className="error">{error}</div>}
    </form>
  );
};

export default WorkoutUpdate;

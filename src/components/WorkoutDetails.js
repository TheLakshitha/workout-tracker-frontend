import { useWorkoutContext } from "../hooks/useWorkoutContext"
import { useAuthContext } from "../hooks/useAuthContext";

const WorkoutDetails = ({ workout, setSelectedWorkout }) => {

  const { dispatch } = useWorkoutContext();
  const { user } = useAuthContext()

  const handleClick = async () => {

    if (!user) {
      return
    }

    const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/workouts/` + workout._id, {
      method: 'DELETE',
      headers: {
          'Authorization': `Bearer ${user.token}`
        }
      
    });
    const json = await response.json();

    if (response.ok) {
      dispatch({ type: 'DELETE_WORKOUT', payload: json });
    } 
  };

  const handleClickU = () => {
    setSelectedWorkout(workout);   // ✅ THIS IS THE KEY LINE
  };

  return (
    <div className="workout-details">
      <h4>{workout.title}</h4>
      <p><strong>Load (kg): </strong>{workout.load}</p>
      <p><strong>Reps : </strong>{workout.reps}</p>
      <p>{workout.createdAt}</p>

      <span className="material-symbols-outlined" onClick={handleClick}>
        delete
      </span>

      <span className="material-symbols-outlined" onClick={handleClickU}>
        update
      </span>
    </div>
  );
};

export default WorkoutDetails;

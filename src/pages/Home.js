import { useEffect, useState } from "react";
import WorkoutDetails from "../components/WorkoutDetails";
import WorkoutForm from "../components/WorkoutForm";
import WorkoutUpdate from "../components/WorkoutUpdate";
import { useWorkoutContext } from "../hooks/useWorkoutContext";
import { useAuthContext } from "../hooks/useAuthContext"

const Home = () => {

  const { workouts, dispatch } = useWorkoutContext()
  const [selectedWorkout, setSelectedWorkout] = useState(null)
  const { user } = useAuthContext()

  useEffect(() => {
    const fetchworkouts = async () => {
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/workouts`, {
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      })
      const json = await response.json()

      if (response.ok) {
        dispatch({ type: 'SET_WORKOUT', payload: json })
      }
    }

    if (user) {
      fetchworkouts()
    }

  }, [dispatch, user])

  return (
    <div className="home">
      <div className="workouts">
        {workouts && workouts.map((workout) => (
          <WorkoutDetails 
            key={workout._id} 
            workout={workout}
            setSelectedWorkout={setSelectedWorkout}
          />
        ))}
      </div>

      {/*  CONDITIONAL RENDERING */}
      {selectedWorkout ? (
        <WorkoutUpdate 
          workout={selectedWorkout}
          setSelectedWorkout={setSelectedWorkout}
        />
      ) : (
        <WorkoutForm />
      )}
    </div>
  );
};

export default Home;

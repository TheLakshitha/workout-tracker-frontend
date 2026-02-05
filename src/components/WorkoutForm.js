import { useState } from "react"
import { useWorkoutContext } from "../hooks/useWorkoutContext"
import { useAuthContext } from "../hooks/useAuthContext"

const WorkoutForm = () => {

    const { dispatch } = useWorkoutContext()
    const { user } = useAuthContext()

    const [title, setTitle] = useState('')
    const [load, setLoads] = useState('')
    const [reps, setReps] = useState('')
    const [error, setError] = useState(null)
    const [emptyFields, setEmptyFields] = useState([])

    const handleSubmit = async (e) => {
        e.preventDefault()  // prevent reloading the page

        if (!user) {
            setError('User must be logged in')
            return
        }

        const workout = { title, load, reps }

        const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/workouts`, {
            method: 'POST',
            body: JSON.stringify(workout),
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${user.token}`

            }
        })
        const json = await response.json()

        if (!response.ok) {
            setError(json.error)
            setEmptyFields(json.emptyFields)
        }
        if (response.ok) {
            setTitle('')
            setLoads('')
            setReps('')
            setError(null)
            setEmptyFields([])
            console.log("new workout added", json)
            dispatch({ type: 'CREATE_WORKOUT', payload: json })
        }

    }

    return (

        <form className="create" onSubmit={handleSubmit}>
            <h3>Add New Workout</h3>

            <label>Excersize Titile:</label>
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

            <button>Add workout</button>
            {error && <div className="error">{error}</div>}
        </form>
    );
}

export default WorkoutForm;
import { useAuthContext } from "./useAuthContext"
import { useWorkoutContext } from "./useWorkoutContext"

export const useLogout = ()  => {

    const { dispatch } = useAuthContext()
    const { dispatch: workoutDispatch } = useWorkoutContext() // it has been named different (dispatch:workoutDispatch) because there cant be two names as dispatche.

    const logout = () => {
        // remove user from storage
        localStorage.removeItem('user')

        //dispatch logout function
        dispatch({type: 'LOGOUT'})
        workoutDispatch({type: 'SET_WORKOUTS', payload: null})
    }

    return {logout}
}
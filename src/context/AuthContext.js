import { createContext, useReducer, useEffect } from "react"

export const AuthContext = createContext()

export const authReducer = (state, action) => {
    switch (action.type) {
        case 'LOGIN':
            return { user: action.payload }
        case 'LOGOUT':
            return { user: null}
        default:
            return state        
    }
}

export const AuthContextProvider = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, {
        user: null
    })

    useEffect(() => {    // we added this useEffect because if the page refreshed the loged in user become null.(logged out) but in the local storage user is still exists. to prevent the llogged out we create this.
        const user = JSON.parse(localStorage.getItem('user')) // we use .parse because when stored in local storage its a json string. we need convert it to json object
        
        if (user) {
            dispatch({type : 'LOGIN' , payload : user})
        }
    }, [])

    console.log('AuthContext state :' , state)

    return (
        <AuthContext.Provider value={{...state, dispatch}}>
            { children }
        </AuthContext.Provider>
    )
} 
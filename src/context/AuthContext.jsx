import { createContext, useEffect, useState, useContext } from 'react'
import supabase from '../config/supabaseClient'

const AuthContext = createContext()

export const AuthContextProvider = ({children}) => {
    const [session, setSession] = useState(undefined);

    //signup
    const signUpNewUser = async (email, password) => {
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
        });

        if(error){
            console.error("signup problem")
            return { success: false, error };
        }
        return { success: true, data }
    }

    const signInUser = async (email, password) => {
        try {
            const { data, error} = await supabase.auth.signInWithPassword({
                email: email,
                password: password,
            });
            if(error) {
                console.error("sign in error", error)
                return { success: false, error: error.message}
            }
            console.log("sign in works", data)
            return { success: true, data }
        } catch(error) {
            console.error("an error", error)
        }
    }

    useEffect(() => {
        supabase.auth.getSession().then(({data: {session } } ) =>{
            setSession(session);
        })

        supabase.auth.onAuthStateChange((_event, session ) => {
            setSession(session)
        })
    }, [])

    //to sign out
    const signOut = () => {
        const {error} = supabase.auth.signOut()
        if(error){
            console.error("error beep", error)
        }
    }

    return(
        <AuthContext.Provider value={{session, signUpNewUser, signInUser, signOut}}>
            {children}
        </AuthContext.Provider>
    )
}

export const UserAuth = () =>{
    return useContext(AuthContext);
}
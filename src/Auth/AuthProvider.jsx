import React, { useEffect, useState } from 'react';
import { auth } from '../FireBase/Firebase.init';
import { contextprovider } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, sendEmailVerification, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';



const provider = new GoogleAuthProvider();

const AuthProvider = ({children}) => {

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [cart, setCart] = useState([])

    const signin = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password)
    }
    const login = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password)
    }
    const logout = () => {
        return signOut(auth)
    }
    const forget = (gmail) => {
        return sendPasswordResetEmail(auth, gmail)
    }
    const verify = () => {
        return sendEmailVerification()
    }
    const handlegoogle = () => {
        setLoading(true)
        return signInWithPopup(auth, provider)
    }
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);
    const data = {
        signin,
        login,
        logout, forget,
        verify, user, setUser, handlegoogle,
        loading, setLoading,
        cart, setCart
    }

    return (
        <>
            <contextprovider.Provider value={data}>
                {children}
            </contextprovider.Provider>
        </>
    );
};

export default AuthProvider;
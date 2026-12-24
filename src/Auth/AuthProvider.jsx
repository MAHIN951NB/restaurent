import React, { useEffect, useState } from 'react';
import { auth } from '../FireBase/Firebase.init';
import { contextprovider } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, sendEmailVerification, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';



const provider = new GoogleAuthProvider();

const AuthProvider = ({children}) => {

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [authInitializing, setAuthInitializing] = useState(true)
    const [cart, setCart] = useState([])
    const [orders, setOrders] = useState([])
    const [ordersLoading, setOrdersLoading] = useState(false)

    const signin = (email, password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password).finally(() => setLoading(false))
    }
    const login = (email, password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password).finally(() => setLoading(false))
    }
    const logout = () => {
        setLoading(true)
        return signOut(auth).finally(() => setLoading(false))
    }
    const forget = (gmail) => {
        return sendPasswordResetEmail(auth, gmail)
    }
    const verify = () => {
        return sendEmailVerification(auth.currentUser)
    }
    const handlegoogle = () => {
        setLoading(true)
        return signInWithPopup(auth, provider).finally(() => setLoading(false))
    }
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
            setAuthInitializing(false);

            if (currentUser?.email) {
                setOrdersLoading(true);
                fetch(`http://localhost:3000/user/orders?email=${encodeURIComponent(currentUser.email)}`)
                    .then((res) => (res.ok ? res.json() : []))
                    .then((fetchedOrders) => {
                        setOrders(Array.isArray(fetchedOrders) ? fetchedOrders : []);
                    })
                    .catch(() => {
                        setOrders([]);
                    })
                    .finally(() => {
                        setOrdersLoading(false);
                    });
            } else {
                setOrders([]);
                setOrdersLoading(false);
            }
        });
        return () => unsubscribe();
    }, []);
    const data = {
        signin,
        login,
        logout, forget,
        verify, user, setUser, handlegoogle,
        loading, setLoading,
        cart, setCart,
        orders, setOrders,
        ordersLoading, setOrdersLoading
    }

    return (
        <>
            <contextprovider.Provider value={data}>
                {authInitializing ? (
                    <div className="espresso flex min-h-screen items-center justify-center text-cream">
                        <span className="loading loading-spinner loading-lg text-[#c9a063]" />
                    </div>
                ) : (
                    children
                )}
            </contextprovider.Provider>
        </>
    );
};

export default AuthProvider;
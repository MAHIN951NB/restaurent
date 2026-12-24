import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router';
import { contextprovider } from '../Auth/AuthContext';

const Private = ({ children }) => {
    const { user, loading } = useContext(contextprovider);
    const location = useLocation();

    if (loading) {
        return (
            <div className="mocha flex min-h-screen items-center justify-center text-cream">
                <div className="flex flex-col items-center gap-3">
                    <span className="loading loading-spinner loading-lg text-[#c9a063]" />
                    <p className="text-xs uppercase tracking-[0.2em] text-goldsoft">
                        Loading your session...
                    </p>
                </div>
            </div>
        );
    }

    if (user && children) {
        return children;
    }

    return <Navigate to="/signin" state={{ from: location.pathname }} replace />;
};

export default Private;

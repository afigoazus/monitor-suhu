'use client';
import React, { createContext, useState, useContext } from 'react';

// 1. Context dibuat
const AuthContext = createContext(null);

// 2. Provider dibuat untuk "menyediakan" data
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const login = (userData) => {
        setUser(userData);
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

// --- DI SINILAH useAuth DIBUAT ---
// 3. Custom Hook dibuat untuk "mengambil" data
export const useAuth = () => {
    return useContext(AuthContext);
};
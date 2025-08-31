import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

// User interface
export interface User {
    id: string;
    name: string;
    email: string;
}

// Auth context interface
interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
    signup: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
    logout: () => Promise<void>;
    loading: boolean;
}

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Storage keys
const STORAGE_KEYS = {
    USERS: '@auth_users',
    CURRENT_USER: '@auth_current_user',
};

// Email validation function
const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Auth provider component
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    // Load user from storage on app start
    useEffect(() => {
        loadUserFromStorage();
    }, []);

    const loadUserFromStorage = async () => {
        try {
            const currentUser = await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER);
            if (currentUser) {
                setUser(JSON.parse(currentUser));
            }
        } catch (error) {
            console.error('Error loading user from storage:', error);
        } finally {
            setLoading(false);
        }
    };

    const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
        try {
            // Validate input
            if (!email || !password) {
                return { success: false, error: 'Email and password are required' };
            }

            if (!isValidEmail(email)) {
                return { success: false, error: 'Please enter a valid email address' };
            }

            // Get stored users
            const storedUsers = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
            const users: User[] = storedUsers ? JSON.parse(storedUsers) : [];

            // Find user by email and password (in real app, passwords should be hashed)
            const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

            if (!foundUser) {
                return { success: false, error: 'No account found with this email address' };
            }

            // For simplicity, we'll store password in a separate array with same index
            const storedPasswords = await AsyncStorage.getItem('@auth_passwords');
            const passwords: string[] = storedPasswords ? JSON.parse(storedPasswords) : [];
            const userIndex = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());

            if (userIndex === -1 || passwords[userIndex] !== password) {
                return { success: false, error: 'Incorrect password' };
            }

            // Save current user
            setUser(foundUser);
            await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(foundUser));

            return { success: true };
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, error: 'An error occurred during login' };
        }
    };

    const signup = async (name: string, email: string, password: string): Promise<{ success: boolean; error?: string }> => {
        try {
            // Validate input
            if (!name || !email || !password) {
                return { success: false, error: 'All fields are required' };
            }

            if (!isValidEmail(email)) {
                return { success: false, error: 'Please enter a valid email address' };
            }

            if (password.length < 6) {
                return { success: false, error: 'Password must be at least 6 characters long' };
            }

            // Get existing users
            const storedUsers = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
            const users: User[] = storedUsers ? JSON.parse(storedUsers) : [];

            // Check if user already exists
            const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
            if (existingUser) {
                return { success: false, error: 'An account with this email already exists' };
            }

            // Create new user
            const newUser: User = {
                id: Date.now().toString(),
                name: name.trim(),
                email: email.toLowerCase().trim(),
            };

            // Add to users array
            users.push(newUser);

            // Store passwords separately (in real app, use proper hashing)
            const storedPasswords = await AsyncStorage.getItem('@auth_passwords');
            const passwords: string[] = storedPasswords ? JSON.parse(storedPasswords) : [];
            passwords.push(password);

            // Save to storage
            await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
            await AsyncStorage.setItem('@auth_passwords', JSON.stringify(passwords));

            // Log in the new user
            setUser(newUser);
            await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(newUser));

            return { success: true };
        } catch (error) {
            console.error('Signup error:', error);
            return { success: false, error: 'An error occurred during signup' };
        }
    };

    const logout = async (): Promise<void> => {
        try {
            await AsyncStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
            setUser(null);
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    const value: AuthContextType = {
        user,
        login,
        signup,
        logout,
        loading,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use auth context
export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};


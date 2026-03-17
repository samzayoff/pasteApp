import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for logged strictly logged-in users
        const savedUser = localStorage.getItem('pasteApp_user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    const login = (username, password) => {
        // Fetch users array
        const users = JSON.parse(localStorage.getItem('pasteApp_users') || '[]');

        // Find existing user payload mapping valid username to valid password
        const existingUser = users.find(u => u.username === username && u.password === password);

        if (!existingUser) {
            return { success: false, error: 'Invalid username or password' };
        }

        // Set user inside Context securely omitting password object ref
        const userObj = { id: existingUser.id, username: existingUser.username };
        setUser(userObj);

        localStorage.setItem('pasteApp_user', JSON.stringify(userObj));
        return { success: true };
    };

    const register = (username, password) => {
        const users = JSON.parse(localStorage.getItem('pasteApp_users') || '[]');

        // Check availability
        if (users.find(u => u.username === username)) {
            return { success: false, error: 'Username already exists' };
        }

        // Save to DB (local storage mock table)
        const newUser = { id: Date.now().toString(), username, password };
        users.push(newUser);
        localStorage.setItem('pasteApp_users', JSON.stringify(users));

        // Auto-login new user seamlessly
        const userObj = { id: newUser.id, username: newUser.username };
        setUser(userObj);
        localStorage.setItem('pasteApp_user', JSON.stringify(userObj));

        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('pasteApp_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);

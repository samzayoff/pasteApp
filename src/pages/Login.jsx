import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiLogIn, FiUserPlus, FiUser, FiLock } from 'react-icons/fi';

export function Login() {
    const [isLoginMode, setIsLoginMode] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const { login, register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validation Checks
        if (!username.trim() || username.length < 3) {
            toast.error('Username must be at least 3 characters long');
            return;
        }

        if (!password.trim() || password.length < 6) {
            toast.error('Password must be at least 6 characters long');
            return;
        }

        // Processing Auth action
        if (isLoginMode) {
            const res = login(username, password);
            if (res.success) {
                toast.success(`Welcome back, ${username}!`);
                navigate('/');
            } else {
                toast.error(res.error);
            }
        } else {
            const res = register(username, password);
            if (res.success) {
                toast.success(`Account registered! Welcome, ${username}!`);
                navigate('/');
            } else {
                toast.error(res.error);
            }
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[80vh]">
            <div className="glass-panel p-8 sm:p-10 rounded-2xl w-full max-w-md animate-fade-in mx-4">
                <div className="text-center mb-10">
                    <div className="bg-blue-600/20 p-4 rounded-full text-blue-500 inline-block mb-4 shadow-lg shadow-blue-500/10 transition-transform duration-300 transform hover:scale-110">
                        {isLoginMode ? <FiUser size={32} /> : <FiUserPlus size={32} />}
                    </div>
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                        {isLoginMode ? 'Welcome Back' : 'Create Account'}
                    </h2>
                    <p className="text-gray-400 mt-2 text-sm max-w-xs mx-auto">
                        {isLoginMode
                            ? 'Login to securely manage your code snippets.'
                            : 'Sign up to start saving and sharing your pastes securely.'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400 ml-1">Username</label>
                        <div className="relative flex items-center group">
                            <FiUser className="absolute left-4 text-gray-500 group-focus-within:text-blue-500 transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="e.g., alex_coder"
                                className="glass-input pl-11"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                autoFocus
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400 ml-1">Password</label>
                        <div className="relative flex items-center group">
                            <FiLock className="absolute left-4 text-gray-500 group-focus-within:text-blue-500 transition-colors" size={18} />
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="glass-input pl-11"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn-primary w-full py-3 mt-4">
                        {isLoginMode ? (
                            <><FiLogIn size={20} /> Secure Login</>
                        ) : (
                            <><FiUserPlus size={20} /> Register Account</>
                        )}
                    </button>

                    <div className="text-center mt-6">
                        <button
                            type="button"
                            onClick={() => {
                                setIsLoginMode(!isLoginMode);
                                setUsername('');
                                setPassword('');
                            }}
                            className="text-sm text-blue-400 hover:text-blue-300 transition-colors hover:underline underline-offset-4"
                        >
                            {isLoginMode
                                ? "Don't have an account? Sign up"
                                : "Already have an account? Log in"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

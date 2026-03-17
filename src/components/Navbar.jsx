import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiFileText, FiLogOut, FiLogIn, FiPlus, FiMenu } from 'react-icons/fi';

export function Navbar({ onToggleSidebar }) {
    const { user, logout } = useAuth();

    return (
        <nav className="border-b border-border bg-surface/50 backdrop-blur-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center gap-3">
                        <button className="lg:hidden btn-icon p-2 -ml-2" onClick={onToggleSidebar} title="Toggle Sidebar">
                            <FiMenu size={24} />
                        </button>
                        <div className="bg-blue-600/20 p-2 rounded-xl text-blue-500 hidden sm:block">
                            <FiFileText size={24} />
                        </div>
                        <Link to="/" className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                            PasteApp
                        </Link>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link to="/" className="btn-secondary hidden sm:flex">
                            <FiPlus /> New Paste
                        </Link>

                        <div className="h-6 w-px bg-border mx-2 hidden sm:block"></div>

                        {user ? (
                            <div className="flex items-center gap-4">
                                <span className="text-sm font-medium text-gray-400">
                                    Hi, <span className="text-white">{user.username}</span>
                                </span>
                                <button onClick={logout} className="btn-icon text-red-400 hover:text-red-300 hover:bg-red-400/10" title="Logout">
                                    <FiLogOut size={20} />
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="btn-primary py-2 px-4 shadow-none">
                                <FiLogIn /> Login
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}

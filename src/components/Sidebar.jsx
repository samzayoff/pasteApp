import { usePastes } from '../hooks/usePastes';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import { FiFile, FiLock, FiX } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

export function Sidebar({ isOpen, closeSidebar }) {
    const { pastes } = usePastes();
    const { user } = useAuth();

    return (
        <>
            {/* Mobile Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
                    onClick={closeSidebar}
                />
            )}

            <aside className={`fixed inset-y-0 left-0 z-50 w-80 bg-surface border-r border-border overflow-y-auto shrink-0 transition-transform duration-300 ease-in-out lg:static lg:block lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:translate-x-0 scrollbar-thin ${isOpen ? 'translate-x-0' : '-translate-x-full'
                }`}>
                <div className="p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                            Recent Pastes
                        </h2>
                        <button className="lg:hidden btn-icon text-gray-400 p-1" onClick={closeSidebar}>
                            <FiX size={24} />
                        </button>
                    </div>

                    {pastes.length === 0 ? (
                        <div className="text-gray-500 text-sm text-center py-10 bg-black/20 rounded-xl border border-border/50">
                            No pastes found. Create one!
                        </div>
                    ) : (
                        <ul className="space-y-3">
                            {pastes.map(paste => (
                                <li key={paste.id} className="group">
                                    <Link to={`/paste/${paste.id}`} onClick={closeSidebar} className="block p-4 rounded-xl bg-[#1e2332]/50 border border-transparent hover:border-blue-500/30 hover:bg-[#1e2332] transition-all">
                                        <div className="flex items-start gap-3">
                                            <div className="mt-1 text-blue-400">
                                                <FiFile size={16} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-medium text-gray-200 truncate group-hover:text-blue-400 transition-colors">
                                                    {paste.title}
                                                </p>
                                                <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                                                    <span>{paste.syntax}</span>
                                                    <span>•</span>
                                                    <span className="truncate">
                                                        {formatDistanceToNow(new Date(paste.createdAt), { addSuffix: true })}
                                                    </span>
                                                    {paste.authorId === user?.id && <span className="ml-auto text-green-500">Yours</span>}
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </aside>
        </>
    );
}

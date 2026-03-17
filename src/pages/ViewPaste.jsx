import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePastes } from '../hooks/usePastes';
import { useAuth } from '../context/AuthContext';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import { FiCopy, FiEdit2, FiTrash2, FiSave, FiEye, FiClock, FiUser, FiInfo } from 'react-icons/fi';

export function ViewPaste() {
    const { id } = useParams();
    const { getPasteById, updatePaste, deletePaste } = usePastes();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [paste, setPaste] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [content, setContent] = useState('');
    const [title, setTitle] = useState('');
    const [syntax, setSyntax] = useState('');
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    useEffect(() => {
        // Prevent form reset on every keystroke when getPasteById changes reference on re-render
        if (paste && paste.id === id) return;

        let p = getPasteById(id);

        // Sometimes React Router navigates here before usePastes has initialized from localStorage.
        // If not found, check localStorage directly as a fallback before declaring it missing.
        if (!p) {
            const saved = localStorage.getItem('pasteApp_pastes');
            if (saved) {
                const parsed = JSON.parse(saved);
                p = parsed.find(paste => paste.id === id);
            }
        }

        if (!p) {
            toast.error('Paste not found!');
            navigate('/');
        } else {
            setPaste(p);
            setContent(p.content);
            setTitle(p.title);
            setSyntax(p.syntax);
        }
    }, [id, getPasteById, navigate, paste]);

    if (!paste) return null;

    const isAuthor = user && user.id === paste.authorId;

    const handleCopy = () => {
        navigator.clipboard.writeText(content);
        toast.success('Copied to clipboard!');
    };

    const handleSave = () => {
        if (!content.trim()) {
            toast.error('Content cannot be empty');
            return;
        }
        updatePaste(id, title, content, syntax);
        toast.success('Paste updated!');
        setPaste(getPasteById(id));
        setIsEditing(false);
    };

    const handleDelete = () => {
        deletePaste(id);
        toast.success('Paste deleted');
        navigate('/');
    };

    const formattedDate = format(new Date(paste.createdAt), "MMM d, yyyy • h:mm a");

    return (
        <div className="max-w-5xl mx-auto w-full animate-fade-in space-y-6">
            {/* Header Panel */}
            <div className="glass-panel p-6 sm:px-8 sm:py-6 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mt-20 -mr-20 pointer-events-none"></div>
                <div className="relative">
                    {isEditing ? (
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="glass-input text-2xl font-bold bg-transparent border-b-2 border-blue-500/50 rounded-none px-0 py-1 mb-2 max-w-sm"
                        />
                    ) : (
                        <h1 className="text-3xl font-bold text-white tracking-tight mb-3">
                            {paste.title}
                        </h1>
                    )}

                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-1.5 bg-[#1e2332] px-3 py-1.5 rounded-lg border border-border">
                            <FiUser size={14} className="text-blue-400" />
                            <span className="font-medium text-gray-300">{paste.authorName}</span>
                        </div>

                        <div className="flex items-center gap-1.5 bg-[#1e2332] px-3 py-1.5 rounded-lg border border-border">
                            <span className="px-2 py-0.5 rounded text-xs font-mono bg-blue-500/10 text-blue-400 uppercase tracking-wider">
                                {isEditing ? (
                                    <select
                                        value={syntax}
                                        onChange={(e) => setSyntax(e.target.value)}
                                        className="bg-transparent outline-none cursor-pointer"
                                    >
                                        <option value="text">Text</option>
                                        <option value="javascript">JS</option>
                                        <option value="python">PY</option>
                                        <option value="html">HTML</option>
                                        <option value="css">CSS</option>
                                        <option value="json">JSON</option>
                                    </select>
                                ) : paste.syntax}
                            </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                            <FiClock size={14} /> {formattedDate}
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2 sm:self-start">
                    <button onClick={handleCopy} className="btn-secondary px-4 py-2 text-sm">
                        <FiCopy /> Copy
                    </button>

                    {isAuthor && !isEditing && (
                        <button onClick={() => setIsEditing(true)} className="btn-secondary px-4 py-2 text-sm text-blue-400 hover:text-blue-300 hover:border-blue-500/30">
                            <FiEdit2 /> Edit
                        </button>
                    )}

                    {isAuthor && isEditing && (
                        <button onClick={handleSave} className="btn-primary px-4 py-2 text-sm shadow-md shadow-blue-500/20">
                            <FiSave /> Save
                        </button>
                    )}

                    {isAuthor && !showDeleteConfirm && (
                        <button onClick={() => setShowDeleteConfirm(true)} className="btn-icon text-red-500 hover:bg-red-500/10 hover:border-red-500/30" title="Delete">
                            <FiTrash2 size={20} />
                        </button>
                    )}

                    {isAuthor && showDeleteConfirm && (
                        <div className="flex items-center gap-2 animate-fade-in bg-red-500/10 px-3 py-1.5 rounded-xl border border-red-500/30">
                            <span className="text-sm font-medium text-red-400">Sure?</span>
                            <button onClick={handleDelete} className="text-xs bg-red-500/20 text-red-400 hover:bg-red-500/40 px-2 py-1 rounded-md transition-colors">Yes</button>
                            <button onClick={() => setShowDeleteConfirm(false)} className="text-xs text-gray-400 hover:text-white px-2 py-1 transition-colors">No</button>
                        </div>
                    )}
                </div>
            </div>

            {/* Editor Panel */}
            <div className="glass-panel p-2 rounded-2xl">
                <div className="bg-[#11131c] rounded-xl overflow-hidden shadow-inner flex flex-col">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-[#2a2f42] bg-[#1a1c24]">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                        </div>
                        <div className="text-xs font-mono text-gray-500">{isEditing ? 'Editing Mode' : 'View Mode'}</div>
                    </div>

                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        disabled={!isEditing}
                        spellCheck="false"
                        className={`w-full min-h-[500px] bg-transparent text-[#a5b4fc] font-mono text-[15px] leading-relaxed p-6 outline-none resize-y ${isEditing ? 'focus:bg-[#131520]' : 'opacity-90'
                            }`}
                    />
                </div>
            </div>
        </div>
    );
}

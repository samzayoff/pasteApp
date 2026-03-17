import { useState } from 'react';
import { usePastes } from '../hooks/usePastes';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiSave, FiCode } from 'react-icons/fi';

export function Home() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [syntax, setSyntax] = useState('javascript');
    const { savePaste } = usePastes();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!content.trim()) {
            toast.error('Paste content cannot be empty');
            return;
        }
        const id = savePaste(title, content, syntax);
        toast.success('Paste created successfully!');

        // Let the state sync before navigating to avoid the "Paste not found" flashes
        setTimeout(() => {
            navigate(`/paste/${id}`);
        }, 100);
    };

    return (
        <div className="max-w-4xl mx-auto w-full animate-fade-in">
            <div className="flex items-center gap-3 mb-8">
                <div className="bg-blue-600/20 p-3 rounded-2xl text-blue-500">
                    <FiCode size={28} />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">New Paste</h1>
                    <p className="text-gray-400 mt-1">Share your code securely and quickly.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="glass-panel p-6 sm:p-8 rounded-2xl space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400 ml-1">Title (Optional)</label>
                            <input
                                type="text"
                                placeholder="e.g., Database config"
                                className="glass-input"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400 ml-1">Syntax Highlighting</label>
                            <select
                                className="glass-input appearance-none bg-[#1e2332]/50 text-gray-200"
                                value={syntax}
                                onChange={(e) => setSyntax(e.target.value)}
                            >
                                <option value="text">Plain Text</option>
                                <option value="javascript">JavaScript</option>
                                <option value="python">Python</option>
                                <option value="html">HTML</option>
                                <option value="css">CSS</option>
                                <option value="json">JSON</option>
                                <option value="sql">SQL</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between items-center mb-1">
                            <label className="text-sm font-medium text-gray-400 ml-1">Content</label>
                        </div>
                        <textarea
                            placeholder="Paste your code here..."
                            className="code-editor h-[400px]"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            spellCheck="false"
                        />
                    </div>
                </div>

                <div className="flex justify-end gap-4">
                    <button type="button" className="btn-secondary" onClick={() => { setContent(''); setTitle(''); }}>
                        Clear
                    </button>
                    <button type="submit" className="btn-primary">
                        <FiSave size={20} />
                        Create Paste
                    </button>
                </div>
            </form>
        </div>
    );
}

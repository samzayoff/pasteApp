import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useAuth } from '../context/AuthContext';

// Helper to reliably load current pastes directly from localStorage
const loadFromStorage = () => {
    try {
        const saved = localStorage.getItem('pasteApp_pastes');
        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
};

export function usePastes() {
    const [pastes, setPastes] = useState(loadFromStorage());
    const { user } = useAuth();

    // Setup an event listener to keep all usePastes hooks in sync globally!
    useEffect(() => {
        const handleSync = () => setPastes(loadFromStorage());

        window.addEventListener('pastes-updated', handleSync);
        return () => window.removeEventListener('pastes-updated', handleSync);
    }, []);

    const triggerGlobalSync = () => {
        // Dispatch an event so Sidebar and others re-render with new data simultaneously 
        window.dispatchEvent(new Event('pastes-updated'));
    };

    const savePaste = (title, content, syntax) => {
        const newPaste = {
            id: uuidv4(),
            title: title || 'Untitled',
            content,
            syntax: syntax || 'text',
            createdAt: new Date().toISOString(),
            authorId: user?.id || 'anonymous',
            authorName: user?.username || 'Anonymous'
        };

        const currentPastes = loadFromStorage();
        const updated = [newPaste, ...currentPastes];

        // Save precisely over what exists
        localStorage.setItem('pasteApp_pastes', JSON.stringify(updated));
        triggerGlobalSync();

        return newPaste.id;
    };

    const updatePaste = (id, title, content, syntax) => {
        const currentPastes = loadFromStorage();
        const updated = currentPastes.map(p => {
            if (p.id === id) {
                return { ...p, title, content, syntax, updatedAt: new Date().toISOString() };
            }
            return p;
        });

        localStorage.setItem('pasteApp_pastes', JSON.stringify(updated));
        triggerGlobalSync();
    };

    const deletePaste = (id) => {
        const currentPastes = loadFromStorage();
        const updated = currentPastes.filter(p => p.id !== id);

        localStorage.setItem('pasteApp_pastes', JSON.stringify(updated));
        triggerGlobalSync();
    };

    const getPasteById = (id) => {
        let paste = pastes.find(p => p.id === id);
        // Fallback dynamically from storage
        if (!paste) {
            const currentPastes = loadFromStorage();
            paste = currentPastes.find(p => p.id === id);
        }
        return paste;
    };

    // Filter the pastes array to only show the current user's own pastes in lists (like the sidebar)
    const userPastes = pastes.filter(p => p.authorId === user?.id);

    return { pastes: userPastes, savePaste, updatePaste, deletePaste, getPasteById };
}

'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

interface HistoryState {
    visitedAttractions: Set<string>;
    witnessAttraction: (id: string) => void;
    isWitnessed: (id: string) => boolean;
    totalWitnessed: number;
}

const HistoryContext = createContext<HistoryState | null>(null);

const STORAGE_KEY = 'canton-chronicles-witnessed';

export const HistoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [visitedAttractions, setVisitedAttractions] = useState<Set<string>>(new Set());

    // Load from localStorage on mount
    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored) as string[];
                setVisitedAttractions(new Set(parsed));
            }
        } catch {
            // Ignore parse errors
        }
    }, []);

    // Save to localStorage on change
    useEffect(() => {
        if (visitedAttractions.size > 0) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify([...visitedAttractions]));
        }
    }, [visitedAttractions]);

    const witnessAttraction = useCallback((id: string) => {
        setVisitedAttractions(prev => {
            const next = new Set(prev);
            next.add(id);
            return next;
        });
    }, []);

    const isWitnessed = useCallback((id: string) => {
        return visitedAttractions.has(id);
    }, [visitedAttractions]);

    return (
        <HistoryContext.Provider value={{
            visitedAttractions,
            witnessAttraction,
            isWitnessed,
            totalWitnessed: visitedAttractions.size,
        }}>
            {children}
        </HistoryContext.Provider>
    );
};

export const useHistory = (): HistoryState => {
    const context = useContext(HistoryContext);
    if (!context) {
        throw new Error('useHistory must be used within HistoryProvider');
    }
    return context;
};

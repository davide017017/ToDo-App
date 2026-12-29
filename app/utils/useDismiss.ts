import { RefObject, useEffect } from 'react';

// Chiude un pannello con Esc o con un clic all'esterno del contenitore.
export const useDismiss = (
    containerRef: RefObject<HTMLElement | null>,
    isOpen: boolean,
    onDismiss: (reason: 'escape' | 'outside') => void,
) => {
    useEffect(() => {
        if (!isOpen) return;

        const handlePointerDown = (event: MouseEvent) => {
            if (!containerRef.current?.contains(event.target as Node)) onDismiss('outside');
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onDismiss('escape');
        };

        document.addEventListener('mousedown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [containerRef, isOpen, onDismiss]);
};

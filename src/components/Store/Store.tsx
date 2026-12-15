import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface ModalState {
    isOpen: boolean;
    open: () => void;
    close: () => void;
}

const ModalContext = createContext<ModalState | null>(null);

export const ModalProvider = ({ children }: { children: ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);

    const value = {
        isOpen,
        open: () => setIsOpen(true),
        close: () => setIsOpen(false),
    };

    return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
};

export const useModal = () => {
    const ctx = useContext(ModalContext);
    if (!ctx) throw new Error('useModal нужно вызывать внутри ModalProvider');
    return ctx;
};
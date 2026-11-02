import type { ReactNode } from 'react';
import styles from './Button.module.scss';

interface ButtonProps {
    children: ReactNode;
    variant?: 'on' | 'off';
    onClick?: () => void;
    disabled?: boolean;
}

export const Button = ({children, variant = 'on', onClick, disabled}: ButtonProps) => {
    return (
        <button
            className={`${styles.button} ${styles[variant]} ${disabled ? styles.off : ''}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    )
}
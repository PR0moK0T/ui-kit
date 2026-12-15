import type { ReactNode } from 'react';
import styles from './Button.module.scss';

interface ButtonProps {
    children: ReactNode;
    variant?: 'on' | 'off';
    type?: 'button' | 'submit' | 'reset';
    onClick?: () => void;
    disabled?: boolean;
}

export const Button = ({children, variant = 'on', type = 'button', onClick, disabled}: ButtonProps) => {
    return (
        <button 
            type={type}
            className={`${styles.button} ${styles[variant]} ${disabled ? styles.disabled : ''}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    )
}
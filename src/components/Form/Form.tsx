import type { FormEvent, ReactNode } from 'react';
import styles from './Form.module.scss';

interface FormProps {
    children: ReactNode;
    onSubmit: () => void;
}

export const Form = ({ children, onSubmit }: FormProps) => {
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit();
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            {children}
        </form>
    );
};
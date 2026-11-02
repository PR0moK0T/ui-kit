import type { ReactNode } from 'react';
import styles from './Container.module.scss';

interface ConstainerChildren {
    children: ReactNode;
}

export const Container = ({children}: ConstainerChildren) => {
    return (
        <p
        className={`${styles.container}`}
        >
            {children}
        </p>
    )
}
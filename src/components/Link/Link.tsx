import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Route.module.scss';

interface LinkProps {
    to: string;
    children: ReactNode;
}

export const Link = ({ to, children }: LinkProps) => {
    return (
        <NavLink
            to={to}
            end={to === '/'}
            className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
        >
            {children}
        </NavLink>
    );
};
import styles from './Pole.module.scss';

interface PoleProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    type?: 'text' | 'password' | 'email';
    disabled?: boolean;
}

export const Pole = ({value, onChange, placeholder, type = 'text', disabled}: PoleProps) => {
    return (
        <input
            className={`${styles.pole} ${disabled ? styles.disabled : ''}`}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            type={type}
            disabled={disabled}
        />
    )
}
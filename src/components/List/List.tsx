import styles from './List.module.scss';

interface ListItem {
    id: number;
    text: string;
}

interface ListProps {
    items: ListItem[];
}

export const List = ({items}: ListProps) => {
    return (
        <ul className={styles.list}>
            {items.map((item) => (
                <li key={item.id} className={styles.item}>
                    {item.text}
                </li>
            ))}
        </ul>
    )
}
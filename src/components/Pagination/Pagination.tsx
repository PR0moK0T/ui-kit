import styles from './Pagination.module.scss';

interface PaginationProps {
    page: number;
    totalPages: number;
    onChange: (page: number) => void;
}

export const Pagination = ({page, totalPages, onChange}: PaginationProps) => {
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <nav className={styles.pagination}>
            <button className={styles.item} onClick={() => onChange(page - 1)} disabled={page === 1}>
                &lt;
            </button>

            {pages.map((p) => (
                <button
                    key={p}
                    className={`${styles.item} ${p === page ? styles.active : ''}`}
                    onClick={() => onChange(p)}
                >
                    {p}
                </button>
            ))}

            <button className={styles.item} onClick={() => onChange(page + 1)} disabled={page === totalPages}>
                &gt;
            </button>
        </nav>
    )
}
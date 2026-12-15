import { useState } from 'react';
import styles from './App.module.scss';
import { Routes, Route } from 'react-router-dom';
import { Button, Container, Pole, Form, Pagination, Modal, Link, List, useModal } from './index';

const HomePage = () => {
    const [text, setText] = useState('');
    const [page, setPage] = useState(1);
    const { isOpen, open, close } = useModal();

    return (
        <div className={styles.page}>
            <Form onSubmit={() => console.log(text)}>
                <Pole value={text} onChange={setText} placeholder="Введи текст" />
                <Button type="submit">Отправить</Button>
            </Form>

            <Pagination page={page} totalPages={5} onChange={setPage} />

            <Button onClick={open}>Открыть модалку</Button>
            <Modal isOpen={isOpen} onClose={close} title="Заголовок">
                <Container>Содержимое окна</Container>
            </Modal>
        </div>
    )
}

const ListPage = () => {
    const items = [
        { id: 1, text: 'Первый пункт' },
        { id: 2, text: 'Второй пункт' },
        { id: 3, text: 'Третий пункт' },
    ];

    return <List items={items} />
}

export default function App() {
    return (
        <>
            <nav className={styles.nav}>
                <Link to="/">Главная</Link>
                <Link to="/list">Список</Link>
            </nav>

            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/list" element={<ListPage />} />
            </Routes>
        </>
    );
}
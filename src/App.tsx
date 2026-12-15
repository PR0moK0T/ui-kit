import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Button, Container, Pole, Form, Pagination, Modal, Link, Map, useModal } from './index';

const HomePage = () => {
    const [text, setText] = useState('');
    const [page, setPage] = useState(1);
    const { isOpen, open, close } = useModal();

    return (
        <>
            <Form onSubmit={() => console.log(text)}>
                <Pole value={text} onChange={setText} placeholder="Введи текст" />
                <Button type="submit">Отправить</Button>
            </Form>

            <Pagination page={page} totalPages={5} onChange={setPage} />

            <Button onClick={open}>Открыть модалку</Button>
            <Modal isOpen={isOpen} onClose={close} title="Заголовок">
                <Container>Содержимое окна</Container>
            </Modal>
        </>
    )
}

const MapPage = () => {
    const points = [
        { id: 1, lat: 55.7558, lng: 37.6173, title: 'Красная площадь' },
        { id: 2, lat: 55.7494, lng: 37.6205, title: 'Парк Зарядье' },
    ];

    return <Map center={[55.7558, 37.6173]} zoom={13} points={points} />
}

export default function App() {
    return (
        <>
            <nav>
                <Link to="/">Главная</Link>
                <Link to="/map">Карта</Link>
            </nav>

            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/map" element={<MapPage />} />
            </Routes>
        </>
    );
}
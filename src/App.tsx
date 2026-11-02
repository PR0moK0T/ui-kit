import { useState } from "react";
import { Button, Container, Pole } from '../src/index.ts';

export default function App() {
  const [text, setText] = useState('');

  return (
    <>
      <Pole value={text} onChange={setText} placeholder="Введи текст" />
      <Button variant='on'>Primary</Button>
      <Button variant='off'>Primary</Button>
      <Container>Не забывайте заполнять поля! Не забывайте заполнять поля! Не забывайте заполнять поля! Не забывайте заполнять поля! Не забывайте заполнять поля!</Container>
    </>
  );
}
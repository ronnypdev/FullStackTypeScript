import { type ChangeEvent, useMemo, useState } from 'react';
import './App.css';
import { type UserType } from './Home';
import Awaitable from './Awaitable';
import { OptimisticMessages } from './OptimisTicMessages';

async function fetchData(url: string) {
  const response = await fetch(url);
  const users = await response.json();
  return (Array.isArray(users) ? users : [users]) as UserType[];
}

function App() {
  const [id, setId] = useState('');

  const idToGet = `https://jsonplaceholder.typicode.com/posts/${id}`;
  const fetchPromise = useMemo(() => fetchData(idToGet), [idToGet]);

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setId(e.target.value);
  };

  return (
    <>
      {/* id: <input type="text" value={id} onChange={onChange} />
      <Awaitable fetchPromise={fetchPromise} /> */}
      <OptimisticMessages />
    </>
  );
}

export default App;

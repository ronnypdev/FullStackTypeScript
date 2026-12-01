import { useState, useTransition, type MouseEvent } from 'react';
import { type UserType } from './Home';
import ShowMessage from './ShowMessage';

enum SelectedItem {
  Default,
  Users,
  Messages,
}

export default function Transitioner() {
  const [selectedItem, setSelectedItem] = useState(SelectedItem.Default);
  const [_isPending, startTransition] = useTransition();

  const onClickUsers = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    startTransition(() => {
      setSelectedItem(SelectedItem.Users);
    });
  };

  const onClickMessages = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    startTransition(() => {
      setSelectedItem(SelectedItem.Messages);
    });
  };

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '400px',
        }}>
        <button onClick={onClickUsers}>get users</button>
        <button onClick={onClickMessages}>show messages</button>
      </div>
      <div>
        {selectedItem === SelectedItem.Default && <div>Start here</div>}
        {selectedItem === SelectedItem.Users && <UsersLoader />}
        {selectedItem === SelectedItem.Messages && <ShowMessage />}
      </div>
    </div>
  );
}

export function UsersLoader() {
  const users = [];
  for (let i = 0; i < 200; i++) {
    users.push({
      userId: i,
      id: i,
      title: `Title ${i}`,
      body: `Body ${i}`,
    });
  }
  return (
    <>
      {users.map((user) => (
        <UserItem key={user.id} user={user} />
      ))}
    </>
  );
}

export function UserItem({ user }: { user: UserType }) {
  const start = Date.now();

  while (Date.now() - start < 1000) {}
  return <div>{user.title}</div>;
}

import type { UserType } from './App';

interface HomeProps {
  users?: UserType[];
}

export default function Home({ users }: HomeProps) {
  return (
    <>
      {users?.map((user) => {
        return (
          <div
            key={user?.id}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              marginBottom: '10px',
            }}>
            <div>id: {user?.id}</div>
            <div>title: {user?.title}</div>
          </div>
        );
      })}
    </>
  );
}

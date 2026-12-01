import { useState, useTransition, MouseEvent } from 'react';
import { type UserType } from './Home';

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

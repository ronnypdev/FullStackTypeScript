import { useState, useTransition, MouseEvent } from 'react';
import { type UserType } from './Home';

export function UserItem({ user }: { user: UserType }) {
  const start = Date.now();

  while (Date.now() - start < 1000) {}
  return <div>{user.title}</div>;
}

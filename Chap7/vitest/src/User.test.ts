import { beforeAll, describe, expect, it } from 'vitest';
import { allUsers, getLastesId, newUser } from './User';

describe('Check User', () => {
  beforeAll(() => {
    const newUsers = [
      {
        id: 1,
        userName: 'dave',
        fullName: 'Dave Choi',
      },
      {
        id: 2,
        userName: 'linda',
        fullName: 'Linda Smith',
      },
      {
        id: 3,
        userName: 'steve',
        fullName: 'Steve Jobs',
      },
      {
        id: 4,
        userName: 'tom',
        fullName: 'Tom Hanks',
      },
    ];
    newUsers.forEach((usr) => allUsers.push(usr));
  });

  it('newUser function creates a new User object', async () => {
    const id = getLastesId();
    const userName = 'tim';
    const fullName = 'Timothy Green';
    const user = newUser(id, userName, fullName);
    expect(user.id).toBe(id);
    expect(user.userName).toBe(userName);
    expect(user.fullName).toBe(fullName);
  });

  it('newUser function creates a new User object with a valid fields', async () => {
    const lastId = Math.max(...allUsers.map((usr) => usr.id));
    const id = getLastesId();
    const userName = 'will';
    const fullName = 'William Banks';
    const user = newUser(id, userName, fullName);

    expect(user.id).toBeGreaterThan(lastId);
    expect(user.userName).toContain('');
    expect(user.fullName).not.toBeFalsy();
  });
});

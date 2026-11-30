import { use } from 'react';
import { UserType } from './Home';

interface FetcherProps {
  fetchPromise: Promise<UserType[]>;
}

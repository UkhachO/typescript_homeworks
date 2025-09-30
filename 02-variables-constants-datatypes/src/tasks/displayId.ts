import type { Id } from '../types';

export const displayId = (id: Id): void => {
  if (typeof id === 'string') {
    console.log(`ID: ${id.toUpperCase()}`);
  } else {
    console.log(`ID: ${id * 10}`);
  }
};

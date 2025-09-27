import type { Person } from '../types';

export const printPersonInfo = (person: Person): void => {
  const { name, age, city } = person;
  console.log(`Имя: ${name}, Возраст: ${age}, Город: ${city}`);
};

import type { Student } from '../types';

export const printStudentInfo = (student: Student): void => {
  const { name, grade } = student;
  console.log(`Студент: ${name}, Оценка: ${grade}`);
};

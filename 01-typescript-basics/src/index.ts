import { greetUser } from './tasks/greetUser';
import { printPersonInfo } from './tasks/printPersonInfo';
import { squareNumber } from './tasks/squareNumber';
import { isEven } from './tasks/isEven';
import { printStudentInfo } from './tasks/printStudentInfo';
import { logMessage } from './tasks/logMessage';

import type { Person, Student } from './types';

greetUser('Oleksandr');

const person: Person = { name: 'Jennie', age: 24, city: 'Kassel' };
printPersonInfo(person);

const value = 7;
console.log(`squareNumber(${value}) = ${squareNumber(value)}`);
console.log(`isEven(${value}) = ${isEven(value)}`);

const student: Student = { name: 'Igor', grade: 95 };
printStudentInfo(student);

logMessage('Это тестовое сообщение с logMessage()');

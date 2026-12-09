import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({
    path: path.join(currentDir, '.env'),
    quiet: true
});

console.log('Информация из .env:');
console.log(`Имя: ${process.env.NAME}`);
console.log(`Фамилия: ${process.env.SURNAME}`);
console.log(`Группа: ${process.env.GROUP}`);
console.log(`Номер по списку: ${process.env.LIST_NUMBER}`);
console.log(`Порт: ${process.env.PORT}`);
console.log(`Режим доступа: ${process.env.MODE}`);

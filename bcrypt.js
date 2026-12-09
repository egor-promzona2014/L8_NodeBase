import bcrypt from 'bcrypt';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const logFile = path.join(currentDir, 'bcrypt.log');
const saltRounds = 10;
const passwords = Array.from(
    { length: 13 },
    (_, index) => `password-${index + 1}`
);

const results = await Promise.all(
    passwords.map(async (password, index) => {
        const startedAt = Date.now();
        const hash = await bcrypt.hash(password, saltRounds);
        const time = Date.now() - startedAt;

        return {
            number: index + 1,
            password,
            hash,
            time
        };
    })
);

const lines = results.map((item) => {
    return `Пароль ${item.number}: ${item.time} мс`;
});

lines.push('');
lines.push('Вывод о времени:');
lines.push(
    'Все 13 паролей хешировались одновременно через Promise.all. ' +
    'Время зависит от количества раундов соли (10), загрузки процессора ' +
    'и очереди задач в пуле потоков Node.js. Поэтому значения могут ' +
    'немного отличаться: часть паролей ждёт освобождения потока, а первые ' +
    'вызовы могут быть медленнее из-за прогрева модуля.'
);

fs.writeFileSync(logFile, lines.join('\n'), 'utf-8');

for (const item of results) {
    console.log(`Пароль ${item.number}: ${item.time} мс`);
}

console.log('');
console.log('Вывод о времени записан в bcrypt.log');

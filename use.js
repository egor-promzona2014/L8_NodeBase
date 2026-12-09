import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { loadData } from './modules/fetchData.js';
import { sortStrings } from './modules/sort.js';
import { createFolder, deleteFolder, writeFile } from './filemenu.js';

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const usersFolder = path.join(currentDir, 'users');
const namesFile = path.join(usersFolder, 'names.txt');
const emailsFile = path.join(usersFolder, 'emails.txt');
const usersUrl = 'https://jsonplaceholder.typicode.com/users';

const result = loadData(usersUrl);

console.log(`Идёт загрузка: ${result.isLoading}`);

await result.promise;

if (result.error) {
    console.error(result.error.message);
    process.exit(1);
}

const users = result.data;
const usersByName = new Map(users.map((user) => [user.name, user]));
const sortedNames = sortStrings(users.map((user) => user.name));
const sortedUsers = sortedNames.map((name) => usersByName.get(name));

deleteFolder(usersFolder);
createFolder(usersFolder);

writeFile(namesFile, sortedNames.join('\n'));
writeFile(emailsFile, sortedUsers.map((user) => user.email).join('\n'));

console.log(`Пользователей загружено: ${users.length}`);
console.log(`Созданы файлы: ${namesFile}`);
console.log(`Созданы файлы: ${emailsFile}`);

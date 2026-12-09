import './env.js';

import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const currentDir = path.dirname(fileURLToPath(import.meta.url));
const envFiles = {
    start: '.env.development',
    build: '.env.production',
    deploy: '.env.domain'
};
const scriptName = process.env.npm_lifecycle_event;
const envFile = envFiles[scriptName] || '.env.development';
dotenv.config({
    path: path.join(currentDir, envFile),
    override: true,
    quiet: true
});
console.log(`Загружен файл: ${envFile}`);
console.log(`Текущий режим работы: ${process.env.MODE}`);

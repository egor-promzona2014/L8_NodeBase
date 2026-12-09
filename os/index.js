import dotenv from 'dotenv';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({
    path: path.join(currentDir, '..', '.env'),
    quiet: true
});

function showSystemInfo() {
    const info = {
        platform: os.platform(),
        hostName: os.hostname(),
        homeDirectory: os.homedir(),
        freeMemoryMb: Math.round(os.freemem() / 1024 / 1024),
        networkInterfaces: os.networkInterfaces()
    };

    console.log(info);
}

function hasMoreThan4GbFreeMemory() {
    const fourGb = 4 * 1024 * 1024 * 1024;
    return os.freemem() > fourGb;
}

function runWithAccess() {
    if (process.env.MODE === 'admin') {
        showSystemInfo();
    } else {
        console.log('Доступ запрещён: режим MODE не равен admin');
    }
}

console.log(`Свободной памяти больше 4 ГБ: ${hasMoreThan4GbFreeMemory()}`);
runWithAccess();

export { showSystemInfo, hasMoreThan4GbFreeMemory, runWithAccess };

import fs from 'node:fs';
import path from 'node:path';

const serviceNames = new Set([
    'node_modules',
    '.git',
    '.gitignore',
    '.env',
    'package.json',
    'package-lock.json',
    '.vscode',
    '.idea',
    'index.js'
]);

function isServiceItem(name) {
    return serviceNames.has(name) || name.startsWith('.env');
}

export function writeFile(filePath, data) {
    const content = typeof data === 'object'
        ? JSON.stringify(data, null, 2)
        : String(data);

    fs.writeFileSync(filePath, content, 'utf-8');
}

export function readFile(filePath) {
    return fs.readFileSync(filePath, 'utf-8');
}

export function updateFile(filePath, newData) {
    writeFile(filePath, newData);
}

export function clearFile(filePath) {
    fs.writeFileSync(filePath, '', 'utf-8');
}

export function cleanNoise(filePath) {
    const text = readFile(filePath);
    const cleaned = text.replace(/[0-9]/g, '').toLowerCase();
    writeFile(filePath, cleaned);
}

export function copyFile(sourcePath, destPath) {
    fs.copyFileSync(sourcePath, destPath);
}

export function createFolder(folderPath) {
    if (!fs.existsSync(folderPath)) {
        fs.mkdirSync(folderPath, { recursive: true });
    }
}

export function deleteFolder(folderPath) {
    if (fs.existsSync(folderPath)) {
        fs.rmSync(folderPath, { recursive: true, force: true });
    }
}

export function getAllFiles(dirPath = process.cwd(), filesList = []) {
    const items = fs.readdirSync(dirPath);

    for (const item of items) {
        if (isServiceItem(item)) {
            continue;
        }

        const fullPath = path.join(dirPath, item);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            getAllFiles(fullPath, filesList);
        } else {
            filesList.push(fullPath);
        }
    }

    return filesList;
}

export function cleanProject(dirPath = process.cwd()) {
    const items = fs.readdirSync(dirPath);

    for (const item of items) {
        if (isServiceItem(item)) {
            continue;
        }

        const fullPath = path.join(dirPath, item);
        fs.rmSync(fullPath, { recursive: true, force: true });
    }
}

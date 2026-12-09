function normalize(value) {
    return String(value).replace(/\s+/g, '').toLowerCase();
}

export function sortStrings(strings) {
    return [...strings].sort((first, second) => {
        return normalize(first).localeCompare(normalize(second), 'ru');
    });
}

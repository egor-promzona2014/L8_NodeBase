export function loadData(url) {
    const result = {
        data: [],
        isLoading: true,
        error: null
    };
    Object.defineProperty(result, 'promise', {
        value: (async () => {
            try {
                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error(`Ошибка загрузки: ${response.status}`);
                }

                result.data = await response.json();
            } catch (error) {
                result.error = error;
            } finally {
                result.isLoading = false;
            }

            return result;
        })(),
        enumerable: false
    });

    return result;
}

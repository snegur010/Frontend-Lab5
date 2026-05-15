// browser.js — GET запрос к vk.com из браузера через axios.
// Запускается через index.html (Live Server / открыть напрямую).

// Безопасно превращаем любое тело ответа в строку, чтобы потом обрезать.
// vk.com возвращает HTML, но если был бы JSON-объект — substring сломался бы.
function dataPreview(data, max = 1000) {
    const asString = typeof data === 'string' ? data : JSON.stringify(data);
    return asString.length > max ? asString.slice(0, max) + '...' : asString;
}

function showOutput(obj) {
    document.getElementById('response').textContent = JSON.stringify(obj, null, 2);
}

axios.get('https://vk.com')
    .then(response => {
        // Если по какой-то причине запрос всё-таки прошёл — выводим ответ.
        showOutput({
            status: response.status,
            statusText: response.statusText,
            headers: response.headers,
            dataPreview: dataPreview(response.data)
        });
    })
    .catch(error => {
        // В браузере мы ожидаем именно сюда — CORS-ошибку.
        // У CORS-ошибки error.response чаще всего undefined,
        // потому что браузер не даёт JS прочитать ответ от сервера.
        showOutput({
            errorMessage: error.message,
            note: 'Скорее всего это CORS. Подробности — в DevTools → Console.',
            response: error.response ? {
                status: error.response.status,
                statusText: error.response.statusText,
                headers: error.response.headers
            } : null
        });
    });

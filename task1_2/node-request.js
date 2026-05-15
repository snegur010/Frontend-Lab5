// node-request.js — GET запрос к vk.com из Node.js через axios.
// Запуск:   node node-request.js
//
// Файл специально назван не "node.js", чтобы не путать с самим рантаймом Node.

const axios = require('axios');

function dataPreview(data, max = 1000) {
    const asString = typeof data === 'string' ? data : JSON.stringify(data);
    return asString.length > max ? asString.slice(0, max) + '...' : asString;
}

axios.get('https://vk.com')
    .then(response => {
        // В Node.js нет CORS — запрос должен пройти.
        console.log('SUCCESS:', JSON.stringify({
            status: response.status,
            statusText: response.statusText,
            headers: response.headers,
            dataPreview: dataPreview(response.data)
        }, null, 2));
    })
    .catch(error => {
        console.log('ERROR:', JSON.stringify({
            errorMessage: error.message,
            response: error.response ? {
                status: error.response.status,
                statusText: error.response.statusText,
                headers: error.response.headers
            } : null
        }, null, 2));
    });

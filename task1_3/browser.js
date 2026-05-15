// Функция для форматирования ответа
function formatResponse(response) {
    return JSON.stringify(response, null, 2);
}

// Функция для получения информации о геолокации
async function getIPInfo() {
    try {
        // Получаем информацию о геолокации напрямую
        // API автоматически определяет IP клиента
        const geoResponse = await axios.get('https://json.geoiplookup.io/');
        
        // Выводим результат
        document.getElementById('response').textContent = formatResponse({
            ip: geoResponse.data.ip,
            country: geoResponse.data.country_name,
            city: geoResponse.data.city,
            latitude: geoResponse.data.latitude,
            longitude: geoResponse.data.longitude,
            isp: geoResponse.data.isp,
            timezone: geoResponse.data.timezone
        });
    } catch (error) {
        // В случае ошибки выводим информацию об ошибке
        document.getElementById('response').textContent = formatResponse({
            error: error.message,
            response: error.response ? {
                status: error.response.status,
                statusText: error.response.statusText
            } : null
        });
    }
}

// Запускаем получение информации
getIPInfo();

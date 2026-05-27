const products = [
    { id: 1, name: 'OfficeSuite Pro', version: '2024', category: 'office', price: 4990, description: 'Полный офисный пакет для работы с документами. Включает Word, Excel, PowerPoint, Outlook и OneNote. Совместимость с форматами Microsoft Office.', license: 'personal', os: 'Windows, macOS, Linux', image: '📄', systemReq: '4GB RAM, 2GB HDD, 64-битный процессор' },
    { id: 2, name: 'PhotoMaster', version: '5.0', category: 'graphics', price: 3490, description: 'Редактор фотографий с AI-функциями и поддержкой RAW. Нейросетевое улучшение фото, удаление объектов, замена фона.', license: 'personal', os: 'Windows, macOS', image: '🎨', systemReq: '8GB RAM, 1GB HDD, графический процессор с поддержкой OpenGL' },
    { id: 3, name: 'SafeNet Antivirus', version: '2025', category: 'security', price: 2990, description: 'Защита от вирусов, фишинга и вредоносного ПО. Реальный времени сканирование.', license: 'personal', os: 'Windows', image: '🛡️', systemReq: '2GB RAM, 500MB HDD' },
    { id: 4, name: 'CodeStudio IDE', version: '3.0', category: 'dev', price: 7990, description: 'Среда разработки для Python, JavaScript, C++ и Go. Подсветка синтаксиса, автодополнение.', license: 'commercial', os: 'Windows, macOS, Linux', image: '💻', systemReq: '8GB RAM, 2GB HDD' },
    { id: 5, name: 'VectorDraw', version: '2.1', category: 'graphics', price: 4490, description: 'Векторный графический редактор для дизайнеров. Поддержка SVG, AI, EPS.', license: 'personal', os: 'Windows, macOS', image: '✏️', systemReq: '4GB RAM, 1GB HDD' },
    { id: 6, name: 'DataKeeper Backup', version: '4.2', category: 'security', price: 1990, description: 'Автоматическое резервное копирование в облако.', license: 'family', os: 'Windows', image: '💾', systemReq: '2GB RAM, 1GB HDD' },
    { id: 7, name: 'TeamWork Pro', version: '3.5', category: 'office', price: 12990, description: 'Система управления проектами и задачами. Для команд до 10 человек.', license: 'commercial', os: 'Web', image: '👥', systemReq: 'Современный браузер' },
    { id: 8, name: 'SecureVPN', version: '2.0', category: 'security', price: 2490, description: 'Быстрый и безопасный VPN-клиент. Без логирования.', license: 'personal', os: 'Windows, macOS, iOS, Android', image: '🔒', systemReq: '1GB RAM' }
];

const urlParams = new URLSearchParams(window.location.search);
const productId = parseInt(urlParams.get('id')) || 1;
const product = products.find(p => p.id === productId) || products[0];

function renderProduct() {
    const container = document.getElementById('product-container');
    if (!container) return;
    
    container.innerHTML = `
        <div class="product-gallery">
            <div style="background:#e9ecef; border-radius:20px; padding:40px; text-align:center; font-size:80px;">${product.image}</div>
        </div>
        <div class="product-info">
            <h1>${product.name} v${product.version}</h1>
            <div class="product-price">${product.price.toLocaleString()} ₽</div>
            <div class="product-specs">
                <p><strong>Категория:</strong> ${getCategoryName(product.category)}</p>
                <p><strong>Лицензия:</strong> ${getLicenseName(product.license)}</p>
                <p><strong>ОС:</strong> ${product.os}</p>
            </div>
            <p>${product.description}</p>
            <div class="product-specs" style="margin-top:15px;">
                <strong>Системные требования:</strong> ${product.systemReq}
            </div>
            <button class="btn buy-now" id="buy-now-btn">Купить за ${product.price.toLocaleString()} ₽</button>
        </div>
    `;
    
    // Кнопка "Купить" ничего не делает (заглушка для демонстрации)
    const buyBtn = document.getElementById('buy-now-btn');
    if (buyBtn) {
        buyBtn.addEventListener('click', () => {
            // Пустая функция - кнопка не делает ничего
            console.log('Кнопка покупки нажата (демо-режим)');
        });
    }
}

function getCategoryName(category) {
    const map = { office: 'Офисное ПО', graphics: 'Графика и дизайн', security: 'Безопасность', dev: 'Разработка' };
    return map[category] || category;
}

function getLicenseName(license) {
    const map = { personal: 'Персональная', commercial: 'Коммерческая', family: 'Семейная' };
    return map[license] || license;
}

// Отзывы: заглушка, кнопка ничего не делает
function setupReviewsStub() {
    const submitBtn = document.getElementById('submit-review');
    const reviewsList = document.getElementById('reviews-list');
    
    // Показываем статический текст вместо реальных отзывов
    if (reviewsList) {
        reviewsList.innerHTML = '<p>Здесь будут отзывы покупателей. Функция добавления отзывов временно неактивна (демо-режим).</p>';
    }
    
    // Кнопка отправки отзыва ничего не делает
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            alert('Функция добавления отзывов временно недоступна. В реальном проекте здесь будет отправка отзыва на сервер.');
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderProduct();
    setupReviewsStub();
});